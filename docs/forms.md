# Forms: Getform now, Netlify Forms later

Forms send through **Getform**. The Netlify version sits beside it, commented out, ready to switch on.

## The form

```html
<!-- OPTION 1: GETFORM (in use) -->
<form class="form" action="https://getform.io/f/bnlqegyb" method="POST" data-app-form>
<!-- END OPTION 1 -->

<!-- OPTION 2: NETLIFY FORMS (switched off)
<form class="form" name="contact" action="/thank-you" method="POST" data-netlify="true" netlify-honeypot="_gotcha">
  <input type="hidden" name="form-name" value="contact">
END OPTION 2 -->

  <!-- fields go here -->
  <p hidden><label>Leave this empty <input name="_gotcha" tabindex="-1" autocomplete="off"></label></p>
  <button class="button" type="submit">Send message</button>
  <p class="form__status" role="status"></p>
</form>
```

`data-app-form` sends the form without leaving the page. If the phone is offline, the message is saved on that phone, sent when the connection returns, and then removed from the phone.

The address above is the form the version 2 website already uses, so messages arrive in the same inbox. To use another form, copy its address from Getform and replace the one in `site/contact-us.html`. Do not rename the `_gotcha` field: Getform uses it to catch spam robots.

## Switch to Netlify Forms

1. In Netlify, open Forms and turn on form detection.
2. In the page, add `<!--` before and `-->` after the Getform `<form ...>` line.
3. Remove the comment marks around the two Netlify lines.
4. In `site/_headers`, delete `https://getform.io` from `connect-src` and `form-action`.
5. Publish, send a test message, and check that it appears in Netlify under Forms.

Keep `data-app-form` off the Netlify version. It needs a small change to `outbox.js` before it can save Netlify messages offline.

## Good to know

- Getform is now called Forminit. Its free plan allows [one form](https://forminit.com/pricing/), 250 messages a month and 100 MB of files in total. So Contact, Admissions and Vacancies share one address. The `subject` field shows which page a message came from.
- Job applications carry files. With files of up to 7.5 MB each time, 100 MB can fill after about 13 applications. Download the files and delete old messages often, or use a paid plan or Netlify Forms while posts are open.
- Old getform.io addresses [keep working](https://forminit.com/blog/getform-is-now-forminit/). A new Forminit form needs [different field names](https://forminit.com/docs/form-blocks/), so do not swap the address for a new one without renaming the fields.
- If the form has a list of authorised domains in Forminit, add the address of the new Netlify site, or messages will be refused.
- Before launch, send one real message from the published site and check that it arrives. So far, sending has been tested only with a practice server.
