# Campaigns


### Campaign list
[Official Documentation](https://developers.mailerlite.com/docs/campaigns.html#campaign-list)

---
```javascript
const params = {
  filter: {
    status: "sent", // possible statuses: sent, draft, ready
    type: "regular" // possible types: regular, ab, resend, rss
  },
  limit: 25,
  page: 1
};

mailerlite.campaigns.get(params)
  .then(response => {
    console.log(response.data);
  })
  .catch(error => {
    if (error.response) console.log(error.response.data);
  });
```

### Get a campaign
[Official Documentation](https://developers.mailerlite.com/docs/campaigns.html#get-a-campaign)

---
```javascript
mailerlite.campaigns.find("CAMPAIGN_ID")
  .then(response => {
    console.log(response.data);
  })
  .catch(error => {
    if (error.response) console.log(error.response.data);
  });
```

### Create a campaign
[Official Documentation](https://developers.mailerlite.com/docs/campaigns.html#create-a-campaign)

---
```javascript
const params = {
  name: "Dummy AB campaign",
  language_id: 4,
  type:	"ab",
  emails: [{
    subject: "Dummy subject",
    from_name: "Dummy Testerson",
    from: "dummy@mailerlite.io",
    content: "<!DOCTYPE html>\n<html>\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n  <meta http-equiv=\"X-UA-Compatible\" content=\"IE=edge\" />\n  <meta name=\"format-detection\" content=\"address=no\" />\n  <meta name=\"format-detection\" content=\"telephone=no\" />\n  <meta name=\"format-detection\" content=\"email=no\" />\n  <meta name=\"x-apple-disable-message-reformatting\" />\n  <title>Untitled</title>\n  <!-- Style goes here -->\n  <style type=\"text/css\">\n\n  </style>\n</head>\n<body style=\"margin: 0; padding: 0;\">\n<!-- Main table -->\n<table border=\"0\" cellspacing=\"0\" cellpadding=\"0\" width=\"100%\">\n  <tr>\n    <td style=\"padding: 0 40px;\">\n      <!-- Child table -->\n      <table align=\"center\" border=\"0\" cellspacing=\"0\" cellpadding=\"0\" width=\"100%\" style=\"width: 100%; min-width: 100%;\">\n        <tr>\n          <td>\n            <p> This is a test content </p>\n            <a href=\"{$unsubscribe}\">Unsubscribe</a>\n          </td>\n        </tr>\n      </table>\n\n    </td>\n  </tr>\n</table>\n<!-- Footer -->\n</body>\n</html>",
  }],
  groups: ['4243829086487936'],
  ab_settings: {
    test_type: "subject",
    select_winner_by: "o",
    after_time_amount: 2,
    after_time_unit: "d",
    test_split:	5,
    b_value: {
      subject: "Dummy subject AB test",
      from_name: "Dummy Testerson AB test",
      from: "dummy@mailerlite.io"
    }
  }
}

mailerlite.campaigns.create(params)
  .then(response => {
    console.log(response.data);
  })
  .catch(error => {
    if (error.response) console.log(error.response.data);
  });
```

#### Create a campaign with the simple editor

Set `editor: "simple"` on every email and omit `content` to create the email in the simple editor. The email starts blank and is then edited with the emails module. Every email in the campaign must use the same `editor`. `editor` can't be changed after the campaign is created.

```javascript
const params = {
  name: "Dummy simple editor campaign",
  type: "regular",
  emails: [{
    subject: "Dummy subject",
    from_name: "Dummy Testerson",
    from: "dummy@mailerlite.io",
    editor: "simple"
  }],
  groups: ['4243829086487936']
}

mailerlite.campaigns.create(params)
  .then(response => {
    console.log(response.data.data.emails[0].id); // ID of the email to edit
  })
  .catch(error => {
    if (error.response) console.log(error.response.data);
  });
```

Advanced: to start from a template instead of a blank email, also set the same `template_id` (a string) on every email. The template can be a simple editor template from the shared gallery, or one of the account's own simple editor templates, for example one saved from an email with `POST /api/emails/{email_id}/templates`. The template is copied into the new email, and the template itself does not change. Other template types are rejected.

### Update campaign
[Official Documentation](https://developers.mailerlite.com/docs/campaigns.html#update-campaign)

---
```javascript
const params = {
  name: "Dummy resend campaign update",
  language_id: 4,
  type:	"resend",
  emails: [{
    subject: "Dummy subject update",
    from_name: "Dummy Testerson update",
    from: "dummy@mailerlite.io",
    content: "<!DOCTYPE html>\n<html>\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n  <meta http-equiv=\"X-UA-Compatible\" content=\"IE=edge\" />\n  <meta name=\"format-detection\" content=\"address=no\" />\n  <meta name=\"format-detection\" content=\"telephone=no\" />\n  <meta name=\"format-detection\" content=\"email=no\" />\n  <meta name=\"x-apple-disable-message-reformatting\" />\n  <title>Untitled</title>\n  <!-- Style goes here -->\n  <style type=\"text/css\">\n\n  </style>\n</head>\n<body style=\"margin: 0; padding: 0;\">\n<!-- Main table -->\n<table border=\"0\" cellspacing=\"0\" cellpadding=\"0\" width=\"100%\">\n  <tr>\n    <td style=\"padding: 0 40px;\">\n      <!-- Child table -->\n      <table align=\"center\" border=\"0\" cellspacing=\"0\" cellpadding=\"0\" width=\"100%\" style=\"width: 100%; min-width: 100%;\">\n        <tr>\n          <td>\n            <p> This is a test content </p>\n            <a href=\"{$unsubscribe}\">Unsubscribe</a>\n          </td>\n        </tr>\n      </table>\n\n    </td>\n  </tr>\n</table>\n<!-- Footer -->\n</body>\n</html>",
  }],
  groups: ['4243829086487936'],
  resend_settings: {
    test_type: "subject",
    select_winner_by:	"o",
    b_value: {
      subject: "Dummy subject resend",
    }
  }
};

mailerlite.campaigns.update("CAMPAIGN_ID", params)
  .then(response => {
    console.log(response.data);
  })
  .catch(error => {
    if (error.response) console.log(error.response.data);
  });
```

### Schedule a campaign
[Official Documentation](https://developers.mailerlite.com/docs/campaigns.html#schedule-a-campaign)

---
```javascript
const params = {
  delivery: "scheduled",
  schedule: {
    date: "2022-12-12",
    hours: "12",
    minutes: "12",
    timezone_id: 50
  }
};

mailerlite.campaigns.schedule("CAMPAIGN_ID", params)
  .then(response => {
    console.log(response.data);
  })
  .catch(error => {
    if (error.response) console.log(error.response.data);
  });
```

### Cancel a ready campaign
[Official Documentation](https://developers.mailerlite.com/docs/campaigns.html#cancel-a-ready-campaign)

---
```javascript
mailerlite.campaigns.cancel("CAMPAIGN_ID")
  .then(response => {
    console.log(response.data);
  })
  .catch(error => {
    if (error.response) console.log(error.response.data);
  });
```

### Start a deliverability check
[Official Documentation](https://developers.mailerlite.com/api/campaigns#start-a-deliverability-check)

Checks a draft campaign's content and inbox placement before you send it. Content checks finish in seconds, but inbox placement takes a few minutes, so poll the check until `placement.status` is `complete` or `failed`. Starting a check while one is running, or before the email has changed, returns the existing check. You can start 10 checks per hour per account.

---
```javascript
mailerlite.campaigns.startDeliverabilityCheck("CAMPAIGN_ID")
  .then(response => {
    console.log(response.data.data.id);
  })
  .catch(error => {
    if (error.response) console.log(error.response.data);
  });
```

### Get a deliverability check
[Official Documentation](https://developers.mailerlite.com/api/campaigns#get-a-deliverability-check)

`score` is null until the check is complete. `is_outdated` turns true once the email changes, so start a new check after editing.

---
```javascript
mailerlite.campaigns.getDeliverabilityCheck("CAMPAIGN_ID", "CHECK_ID")
  .then(response => {
    console.log(response.data);
  })
  .catch(error => {
    if (error.response) console.log(error.response.data);
  });
```

### Delete a campaign
[Official Documentation](https://developers.mailerlite.com/docs/campaigns.html#delete-a-campaign)

---
```javascript
mailerlite.campaigns.delete("CAMPAIGN_ID")
  .then(response => {
    console.log(response.data);
  })
  .catch(error => {
    if (error.response) console.log(error.response.data);
  });
```

### Get campaign e-commerce stats
[Official Documentation](https://developers.mailerlite.com/api/campaigns#get-campaign-e-commerce-stats)

---
```javascript
const params = {
  shop_id: "SHOP_ID"
};

mailerlite.campaigns.getEcommerceStats("CAMPAIGN_ID", params)
  .then(response => {
    console.log(response.data);
  })
  .catch(error => {
    if (error.response) console.log(error.response.data);
  });
```

### Get campaign e-commerce orders
[Official Documentation](https://developers.mailerlite.com/api/campaigns#get-campaign-e-commerce-orders)

---
```javascript
const params = {
  shop_id: "SHOP_ID",
  limit: 25
};

mailerlite.campaigns.getEcommerceOrders("CAMPAIGN_ID", params)
  .then(response => {
    console.log(response.data);
  })
  .catch(error => {
    if (error.response) console.log(error.response.data);
  });
```
