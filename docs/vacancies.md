# Open and close vacancies

The page is `site/job-application.html`. It has an open view and a closed view. The page changes from open to closed by itself.

## When posts close

You do nothing. At the closing time the posts and the form disappear, and "Applications are closed" appears. Later, check that the date in the closed view is right.

## When new posts open

1. Search for `data-closes` near the top. Change the date and time, for example `2027-06-30T17:00:00+03:00`. Keep `+03:00`, which is Uganda time.
2. Change the closing date in three more places: the sentence under "Five chairs are waiting", the closed view, and the `description` line at the top of the file.
3. Under `class="roles"`, keep one `<label class="role">` for each post. Change its `value`, name, section and number. Copy the chair drawing once for each place.
4. Change the number in the heading "Five chairs are waiting".
5. Add the closing date to `site/school-events.html` ([events.md](events.md)).
6. Run `npm run check`, publish, and send one test application with small files. Check that all files arrive.

## Where applications go

They go to the school's Getform inbox with the subject "Job application" and a reference number such as `GP-7KQ2MX`. Read [forms.md](forms.md) about the space for files. Applications are private: never put them in GitHub.
