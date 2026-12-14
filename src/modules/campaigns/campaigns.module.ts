import { pathSegment, validateId } from '../../utils/helpers.js';
import request from '../../utils/fetch.js'

import type { Config }  from '../../utils/types.js'
import { AxiosResponse } from "axios";
import type { CampaignsInterface, GetCampaignsParams, ListCampaignsResponse, SingleCampaignResponse, CreateUpdateCampaignParams, CreateCampaignParams, ScheduleCampaignParams } from './campaigns.types.js';
import type { CampaignEcommerceReportParams, CampaignEcommerceOrdersParams, CampaignEcommerceStatsResponse, CampaignEcommerceOrdersResponse } from './campaigns.types.js';
import type { DeliverabilityCheckResponse } from './campaigns.types.js';

export default class Campaign implements CampaignsInterface {
    private config: Config;

    constructor(config: Config) {
        this.config = config;
    }

    /**
     * @description List campaigns
     *
     * @see https://developers.mailerlite.com/docs/campaigns.html#campaign-list
     *
     * @params {Object} - List campaigns params
     */
    public get(params: GetCampaignsParams): Promise<AxiosResponse<ListCampaignsResponse>> {
        return request(`/api/campaigns`, {
            method: "GET",
            params: params
        }, this.config);
    }

    /**
     * @description Fetch a campaign by ID
     *
     * @see https://developers.mailerlite.com/docs/campaigns.html#get-a-campaign
     *
     * @campaign_id {String} - Campaign ID
     */
    public find(campaign_id: string): Promise<AxiosResponse<SingleCampaignResponse>> {

        validateId(campaign_id);

        return request(`/api/campaigns/${campaign_id}`, {
            method: "GET"
        }, this.config);
    }

    /**
     * @description Create a campaign.
     * Set `editor: "simple"` on every email (and omit `content`) to create the campaign in the simple editor.
     *
     * @see https://developers.mailerlite.com/docs/campaigns.html#create-a-campaign
     *
     * @requestBody {Object} - Campaign data for create
     */
    public create(requestBody: CreateCampaignParams): Promise<AxiosResponse<SingleCampaignResponse, CreateCampaignParams>> {
        return request(`/api/campaigns`, {
            method: "POST",
            body: requestBody
        }, this.config);
    }

    /**
     * @description Update a campaign
     *
     * @see https://developers.mailerlite.com/docs/campaigns.html#update-campaign
     *
     * @campaign_id {String} - Campaign ID
     * @requestBody {Object} - Campaign data for update
     */
    public update(campaign_id: string, requestBody: CreateUpdateCampaignParams): Promise<AxiosResponse<SingleCampaignResponse, CreateUpdateCampaignParams>> {

        validateId(campaign_id);

        return request(`/api/campaigns/${campaign_id}`, {
            method: "PUT",
            body: requestBody
        }, this.config);
    }

    /**
     * @description Schedule a campaign
     *
     * @see https://developers.mailerlite.com/docs/campaigns.html#schedule-a-campaign
     *
     * @campaign_id {String} - Campaign ID
     * @requestBody {Object} - Campaign data for schedule
     */
    public schedule(campaign_id: string, requestBody: ScheduleCampaignParams): Promise<AxiosResponse<SingleCampaignResponse, ScheduleCampaignParams>> {

        validateId(campaign_id);

        return request(`/api/campaigns/${campaign_id}/schedule`, {
            method: "POST",
            body: requestBody
        }, this.config);
    }

    /**
     * @description Cancel a ready campaign
     *
     * @see https://developers.mailerlite.com/docs/campaigns.html#cancel-a-ready-campaign
     *
     * @campaign_id {String} - Campaign ID
     */
    public cancel(campaign_id: string): Promise<AxiosResponse<SingleCampaignResponse>> {

        validateId(campaign_id);

        return request(`/api/campaigns/${campaign_id}/cancel`, {
            method: "POST"
        }, this.config);
    }

    /**
     * @description Delete a campaign
     *
     * @see https://developers.mailerlite.com/docs/campaigns.html#delete-a-campaign
     *
     * @campaign_id {String} - Campaign ID
     */
    public delete(campaign_id: string): Promise<AxiosResponse<null>> {

        validateId(campaign_id);

        return request(`/api/campaigns/${campaign_id}`, {
            method: "DELETE"
        }, this.config);
    }

    /**
     * @description Get campaign e-commerce stats
     *
     * @see https://developers.mailerlite.com/api/campaigns#get-campaign-e-commerce-stats
     *
     * @campaign_id {String} - Campaign ID
     * @params {Object} - Query parameters
     */
    public getEcommerceStats(campaign_id: string, params: CampaignEcommerceReportParams): Promise<AxiosResponse<CampaignEcommerceStatsResponse>> {

        validateId(campaign_id);

        return request(`/api/campaigns/${campaign_id}/reports/ecommerce`, {
            method: "GET",
            params: params
        }, this.config);
    }

    /**
     * @description Get campaign e-commerce orders
     *
     * @see https://developers.mailerlite.com/api/campaigns#get-campaign-e-commerce-orders
     *
     * @campaign_id {String} - Campaign ID
     * @params {Object} - Query parameters
     */
    public getEcommerceOrders(campaign_id: string, params: CampaignEcommerceOrdersParams): Promise<AxiosResponse<CampaignEcommerceOrdersResponse>> {

        validateId(campaign_id);

        return request(`/api/campaigns/${campaign_id}/reports/ecommerce/orders`, {
            method: "GET",
            params: params
        }, this.config);
    }

    /**
     * @description Start a deliverability check on a draft campaign.
     * Content checks finish in seconds; inbox placement takes a few minutes, so poll `getDeliverabilityCheck`.
     * Returns the running check instead of starting another, and is limited to 10 starts per hour per account.
     *
     * @see https://developers.mailerlite.com/api/campaigns#start-a-deliverability-check
     *
     * @campaign_id {String} - Campaign ID
     */
    public startDeliverabilityCheck(campaign_id: string): Promise<AxiosResponse<DeliverabilityCheckResponse>> {
        return request(`/api/campaigns/${pathSegment(campaign_id)}/deliverability-checks`, {
            method: "POST"
        }, this.config);
    }

    /**
     * @description Get a campaign's deliverability check
     *
     * @see https://developers.mailerlite.com/api/campaigns#get-a-deliverability-check
     *
     * @campaign_id {String} - Campaign ID
     * @check_id {String} - Deliverability check ID
     */
    public getDeliverabilityCheck(campaign_id: string, check_id: string): Promise<AxiosResponse<DeliverabilityCheckResponse>> {
        return request(`/api/campaigns/${pathSegment(campaign_id)}/deliverability-checks/${pathSegment(check_id)}`, {
            method: "GET"
        }, this.config);
    }
};
