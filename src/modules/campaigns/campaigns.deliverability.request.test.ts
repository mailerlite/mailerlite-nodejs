import { describe, it, expect, vi } from "vitest";

const axiosMock = vi.hoisted(() => vi.fn(() => Promise.resolve({ data: {} })));
vi.mock("axios", () => ({ default: axiosMock }));

import { mockClient, lastRequest } from "../../utils/request-mock";
import type { DeliverabilityCheckResponse } from "./campaigns.types";

const mailerlite = mockClient();

describe("Campaign deliverability check requests", () => {
    it("starts a deliverability check", async () => {
        await mailerlite.campaigns.startDeliverabilityCheck("5");

        expect(lastRequest(axiosMock)).toEqual({ method: "POST", path: "/api/campaigns/5/deliverability-checks", query: "", body: undefined });
    });

    it("gets a deliverability check", async () => {
        await mailerlite.campaigns.getDeliverabilityCheck("5", "9");

        expect(lastRequest(axiosMock)).toEqual({ method: "GET", path: "/api/campaigns/5/deliverability-checks/9", query: "", body: undefined });
    });

    it("rejects a numeric check id", () => {
        expect(() => mailerlite.campaigns.getDeliverabilityCheck("5", 9 as never)).toThrow("ID must be of type string");
    });

    it("types the documented response", () => {
        const sample: DeliverabilityCheckResponse = {
            data: {
                id: "1",
                campaign_id: "42",
                status: "complete",
                checked_at: "2026-12-08 10:00:00",
                completed_at: "2026-12-08 10:00:20",
                is_outdated: false,
                has_sending_domain: true,
                score: 82,
                checks: [
                    {
                        type: "spam_phrases",
                        category: "content",
                        status: "complete",
                        conclusion: "warning",
                        findings: [{ type: "spam_phrase", phrase: "act now", location: "subject" }],
                    },
                    {
                        type: "links_images",
                        category: "content",
                        status: "complete",
                        conclusion: "warning",
                        findings: [
                            { type: "image_missing_alt", src: "https://example.com/images/banner.png" },
                            { type: "broken_link", url: "https://example.com/old-page", status: 404 },
                        ],
                    },
                    {
                        type: "dmarc",
                        category: "auth",
                        status: "complete",
                        conclusion: null,
                        findings: [{ type: "no_dmarc_policy", domain: "example.com", policy: "none" }],
                    },
                ],
                placement: {
                    status: "pending",
                    completed_at: null,
                    weighted: true,
                    percentages: { inbox: 88.5, spam: 11.5, not_checked: 0 },
                    untested_audience_share: 12.4,
                    providers: [
                        { provider: "gmail", status: "checked", audience_share: 54.2, percentages: { inbox: 100, spam: 0, not_checked: 0 } },
                        { provider: "yahoo", status: "pending", audience_share: 8.1, percentages: { inbox: 0, spam: 0, not_checked: 0 } },
                        { provider: "gmx", status: "not_checked", audience_share: 4, percentages: { inbox: 0, spam: 0, not_checked: 100 } },
                    ],
                    spam_warnings: [],
                },
            },
        };

        expect(sample.data.checks).toHaveLength(3);
    });
});
