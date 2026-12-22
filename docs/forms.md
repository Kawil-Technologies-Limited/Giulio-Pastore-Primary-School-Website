# Forms: Getform now, Netlify Forms later

Forms send through **Getform**. The Netlify version sits beside it, commented out, ready to switch on.

## The form

```html
<!-- OPTION 1: GETFORM (in use) -->
<form class="form" action="https://getform.io/f/YOUR-FORM-ID" method="POST" data-app-form>
<!-- END OPTION 1 -->

<!-- OPTION 2: NETLIFY FORMS (switched off)
<form class="form" name="contact" action="/thank-you" method="POST" data-netlify="true" netlify-honeypot="website">
  <input type="hidden" name="form-name" value="contact">
END OPTION 2 -->

  <!-- fields go here -->
  <p hidden><label>Leave this empty <input name="website" tabindex="-1" autocomplete="off"></label></p>
  <button class="button" type="submit">Send message</button>
  <p class="form__status" role="status"></p>
</form>
```

`data-app-form` sends the form without leaving the page. If the phone is offline, the message is saved on that phone, sent when the connection returns, and then removed from the phone.

## Switch to Netlify Forms

1. In Netlify, open Forms and turn on form detection.
2. In the page, add `<!--` before and `-->` after the Getform `<form ...>` line.
3. Remove the comment marks around the two Netlify lines.
4. In `site/_headers`, delete `https://getform.io` from `connect-src` and `form-action`.
5. Publish, send a test message, and check that it appears in Netlify under Forms.

Keep `data-app-form` off the Netlify version. It needs a small change to `outbox.js` before it can save Netlify messages offline.

## Good to know

- Getform is now called Forminit. Its free plan allows [one form](https://forminit.com/pricing/). The contact form uses it, so the job form needs a paid plan or Netlify Forms.
- Send a real test message to Getform when the contact page is built (3.1.3). The offline sending has been tested only with a practice server.
