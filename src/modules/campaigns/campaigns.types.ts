import { AxiosResponse } from "axios";
import {Links, Meta, Stats} from "../../utils/types.js";
import {EcommerceBestPerformingEmail, EcommerceReportOrderObject, EcommerceStats} from "../../utils/types.js";

export interface CampaignsInterface {
    get:            (params: GetCampaignsParams)                                => Promise<AxiosResponse<ListCampaignsResponse>>;
    find:           (campaign_id: string)                                       => Promise<AxiosResponse<SingleCampaignResponse>>;
    create:         (params: CreateCampaignParams)                              => Promise<AxiosResponse<SingleCampaignResponse, CreateCampaignParams>>;
    update:         (campaign_id: string, params: CreateUpdateCampaignParams)   => Promise<AxiosResponse<SingleCampaignResponse, CreateUpdateCampaignParams>>;
    schedule:       (campaign_id: string, params: ScheduleCampaignParams)       => Promise<AxiosResponse<SingleCampaignResponse, ScheduleCampaignParams>>;
    cancel:         (campaign_id: string)                                       => Promise<AxiosResponse<SingleCampaignResponse>>;
    delete:         (campaign_id: string)                                       => Promise<AxiosResponse<null>>;
    getEcommerceStats:  (campaign_id: string, params: CampaignEcommerceReportParams)  => Promise<AxiosResponse<CampaignEcommerceStatsResponse>>;
    getEcommerceOrders: (campaign_id: string, params: CampaignEcommerceOrdersParams)  => Promise<AxiosResponse<CampaignEcommerceOrdersResponse>>;
    startDeliverabilityCheck:   (campaign_id: string)                    => Promise<AxiosResponse<DeliverabilityCheckResponse>>;
    getDeliverabilityCheck:     (campaign_id: string, check_id: string)  => Promise<AxiosResponse<DeliverabilityCheckResponse>>;
}

export interface GetCampaignsParams {
    filter?: {
        /**
         * @default "ready"
         */
        status?: "sent" | "draft" | "ready";
        /**
         * @default return all types
         */
        type?: "regular" | "ab" | "resend" | "rss";
    };
    /**
     * @default 25
     */
    limit?: number;
    /**
     * @default 1
     */
    page?: number;
}

export interface ListCampaignsResponse {
    data:   Array<CampaignObject>;
    links:  Links;
    meta:   CampaignsMeta;
}

export interface SingleCampaignResponse {
    data: CampaignObject;
}

export interface CreateUpdateCampaignParams {
    name:	                string;
    language_id?:	        number;
    type:	                "regular" | "ab" | "resend";
    emails:	Array<{
        subject:	        string;
        from_name:	        string;
        from:	            string;
        content?:	        string;
    }>
    groups?:	            Array<string>;
    segments?:	            Array<string>;
    ab_settings?: {
        test_type?:	        "subject" | "sender" | "sending_time";
        select_winner_by?:	"o" | "c";
        after_time_amount?:	number;
        after_time_unit?:	"h" | "d";
        test_split?:	    number;
        b_value?: {
            subject?:	    string;
            from_name?:	    string;
            from?:	        string;
        }
    }
    resend_settings?: {
        test_type?:	        "subject";
        select_winner_by?:	"o" | "c";
        b_value?: {
            subject?:	    string;
        }
    }
}

interface CampaignEmailBaseParams {
    subject:	        string;
    from_name:	        string;
    from:	            string;
}

/** An email of a campaign being created in the default editor. */
export type DefaultEditorCampaignEmailParams = CampaignEmailBaseParams & {
    content?:       string;
    editor?:        never;
    template_id?:   never;
};

/**
 * An email of a campaign being created in the simple editor. `content` is not allowed:
 * the email is edited afterwards with the emails module.
 */
export type SimpleEditorCampaignEmailParams = CampaignEmailBaseParams & {
    /** Create the email in the simple editor. */
    editor:         "simple";
    /**
     * Simple-editor template to start from: one from the shared gallery, or one of the account's own
     * simple-editor templates (for example one saved from an email). Must be the same on every email.
     */
    template_id?:   string;
    content?:       never;
};

export type CreateCampaignEmailParams = DefaultEditorCampaignEmailParams | SimpleEditorCampaignEmailParams;

/**
 * Params for creating a campaign. All emails must use the same editor, so `emails` is either all
 * default editor or all simple editor. The API also requires the same `template_id` on every email.
 * `editor` and `template_id` can't be changed on update.
 */
export interface CreateCampaignParams extends Omit<CreateUpdateCampaignParams, "emails"> {
    emails: Array<DefaultEditorCampaignEmailParams> | Array<SimpleEditorCampaignEmailParams>;
}

export interface ScheduleCampaignParams {
    delivery:	         "instant" | "scheduled" | "timezone_based" | "smart_sending";
    schedule?: {
        date?:           string;
        hours?:          string;
        minutes?:        string;
        timezone_id?:    number;
    }
    resend?: {
        delivery?:	    "day" | "scheduled";
        date?:	        string;
        hours?:	        string;
        minutes?:	    string;
        timezone_id?:	number;
    }
}

export interface CampaignObject {
    id:             string;
    account_id:     string;
    name:           string;
    type:           string;
    status:         string;
    missing_data:   Array<string>;
    settings: {
        track_opens:            string;
        use_google_analytics:   string;
        ecommerce_tracking:     string;
    };
    filter: [
        [
            {
                operator:   string;
                args:       [string, Array<string>];
            }
        ]
    ];
    filter_for_humans:      [Array<string>];
    delivery_schedule:      string;
    language_id:            string;
    created_at:             string;
    updated_at:             string;
    scheduled_for:          string;
    queued_at:              string;
    started_at:             string;
    finished_at:            string;
    stopped_at:             string;
    default_email_id:       string;
    emails:                 Array<Email>;
    used_in_automations:    boolean;
    type_for_humans:        string;
    stats:                  CampaignStats;
    is_stopped:                     boolean;
    has_winner:                     boolean;
    winner_version_for_human:       string;
    winner_sending_time_for_humans: string;
    winner_selected_manually_at:    string;
    uses_ecommerce:                 boolean;
    uses_survey:                    boolean;
    can_be_scheduled:               boolean;
    warnings:                       Array<string>;
    initial_created_at:             string;
    is_currently_sending_out:       boolean;
}

export interface CampaignStats extends Stats {
    forwards_count:     number;
    click_to_open_rate: {
        float:          number;
        string:         string;
    }
}

export interface Email {
    id:               string;
    account_id:       string;
    emailable_id:     string;
    emailable_type:   string;
    type:             string;
    from:             string;
    from_name:        string;
    name:             string;
    subject:          string;
    plain_text:       string;
    screenshot_url:   string;
    preview_url:      string;
    created_at:       string;
    updated_at:       string;
    is_designed:      boolean;
    language_id:      string;
    is_winner:        boolean;
    stats:            EmailStats;
    send_after:       string;
    track_opens:      boolean;
}

export interface EmailStats extends Stats {
    forwards_count:   number;
}

export interface CampaignsMeta extends Meta {
    aggregations: {
        total:      number;
        draft:      number;
        ready:      number;
        sent:       number;
    }
}

export interface CampaignEcommerceReportParams {
    shop_id: string;
}

export interface CampaignEcommerceOrdersParams {
    shop_id: string;
    limit?:  number;
    page?:   number;
}

export interface CampaignEcommerceStatsResponse {
    data: {
        ecommerce:              EcommerceStats;
        best_performing_email:  null | EcommerceBestPerformingEmail;
    };
}

export interface CampaignEcommerceOrdersResponse {
    data:   Array<EcommerceReportOrderObject>;
    links:  Links;
    meta:   Meta;
}

export type DeliverabilityCheckStatus = "pending" | "in_progress" | "complete" | "failed";

export type DeliverabilityCheckType =
    | "spam_phrases"
    | "links_images"
    | "html_quality"
    | "spam_assassin"
    | "spf"
    | "dkim"
    | "dmarc"
    | "blacklist";

export type DeliverabilityCheckFinding =
    | { type: "spam_phrase"; phrase: string; location: "subject" | "body" }
    | { type: "image_missing_alt" | "image_filename_profanity" | "broken_image"; src: string }
    | { type: "empty_link"; text: string }
    | { type: "invalid_link" | "url_shortener"; url: string }
    | { type: "broken_link"; url: string; status: number | null }
    | { type: "image_only" }
    | { type: "deprecated_tag"; tag: string; alternatives: Array<string> }
    | { type: "malicious_code" }
    | { type: "html_error"; message: string; line: number }
    | { type: "invalid_color"; value: string }
    | { type: "spam_filter_rule"; rule: string; description: string; score: number }
    | { type: "not_authenticated"; domain: string | null; error: string | null }
    | { type: "no_dmarc_policy"; domain: string | null; policy: string | null }
    | { type: "blacklisted"; list: string };

export interface DeliverabilityCheckResult {
    type:       DeliverabilityCheckType;
    category:   "content" | "auth";
    status:     "pending" | "running" | "complete" | "failed";
    conclusion: "success" | "warning" | "error" | null;
    findings:   Array<DeliverabilityCheckFinding>;
}

export interface DeliverabilityPlacementPercentages {
    inbox:          number;
    spam:           number;
    not_checked:    number;
}

export interface DeliverabilityPlacementProvider {
    provider:       string;
    status:         "pending" | "checked" | "not_checked";
    audience_share: number;
    percentages:    DeliverabilityPlacementPercentages;
}

export interface DeliverabilityPlacement {
    status:                     "pending" | "complete" | "failed";
    completed_at:               string | null;
    weighted:                   boolean;
    percentages:                DeliverabilityPlacementPercentages;
    untested_audience_share:    number | null;
    providers:                  Array<DeliverabilityPlacementProvider>;
    spam_warnings:              Array<{ provider: string; audience_share: number }>;
}

export interface DeliverabilityCheck {
    id:                 string;
    campaign_id:        string;
    status:             DeliverabilityCheckStatus;
    checked_at:         string;
    completed_at:       string | null;
    /** True once the email has changed since this check ran. */
    is_outdated:        boolean;
    has_sending_domain: boolean;
    /** Null until the check is complete. */
    score:              number | null;
    checks:             Array<DeliverabilityCheckResult>;
    placement:          DeliverabilityPlacement;
}

export interface DeliverabilityCheckResponse {
    data: DeliverabilityCheck;
}
