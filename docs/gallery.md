# Add photos to the gallery

The gallery is `site/school-gallery.html`. Each album has its own folder in `site/assets/img/gallery/`, such as `sport`.

1. Choose photos that show children with respect. Leave out a child whose parent has said no.
2. Use [squoosh.app](https://squoosh.app) to save each photo twice as **WebP**: 1200 pixels wide, and 480 pixels wide. Name them like `sport-6.webp` and `sport-6-480.webp`.
3. Put both files in the album's folder.
4. In `site/school-gallery.html`, find the album, such as `id="sport"`. Copy one `<li>` line and paste it where the photo should appear.
5. Change the two photo names, the sizes in `data-pswp-width` and `data-pswp-height` (large copy), `width` and `height` (small copy), and the words in `alt`. Visitors see these words under the large photo.
6. Change the number of photos in the sentence at the top of the page.
7. Run `npm run check`.

To add an album, copy a whole `<section class="album">`, give it a new `id`, and add a link to it in the bar near the top.
