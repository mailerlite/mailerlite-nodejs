// node examples/campaigns/getDeliverabilityCheck.js CAMPAIGN_ID_string CHECK_ID_string

"use strict";

import dotenv from 'dotenv';
import MailerLite from '../../dist/index.mjs';

dotenv.config();

const mailerlite = new MailerLite({
  api_key: process.env.API_KEY,
});

const [campaign_id = null, check_id = null] = process.argv.slice(2);

mailerlite.campaigns.getDeliverabilityCheck(campaign_id, check_id)
  .then(response => {
    console.log(JSON.stringify(response.data, null, 2));
  })
  .catch(error => {
    if (error.response) console.log(error.response.data);
    console.log(error.message);
  });
