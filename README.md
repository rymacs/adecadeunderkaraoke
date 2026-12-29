# A Decade Under The Influence

The website for A Decade Under The Influence, a live emo and pop punk karaoke band from Ontario, Canada: [adecadeunderkaraoke.com](https://adecadeunderkaraoke.com)

It's plain HTML, CSS and JavaScript with no build step, hosted on GitHub Pages.

## Adding a show

In `index.html`, replace the whole `<div class="no-shows">` block with this list and fill in the values in capitals. For more than one show, repeat the `<li>`, soonest first.

`startDate` and `endDate` need the UTC offset. In Toronto that's `-05:00` in winter and `-04:00` in summer. `PRICE` is just the number, such as `18.50`.

```html
<ul class="links-list">
  <li itemprop="event" itemscope itemtype="https://schema.org/MusicEvent">
    <meta itemprop="name" content="A Decade Under The Influence: Live Band Emo Karaoke">
    <meta itemprop="startDate" content="YYYY-MM-DDT18:30-05:00">
    <meta itemprop="endDate" content="YYYY-MM-DDT22:00-05:00">
    <meta itemprop="description" content="Sing emo and pop punk favourites with a live band behind you.">
    <meta itemprop="image" content="https://adecadeunderkaraoke.com/img/logo.png">
    <meta itemprop="eventStatus" content="https://schema.org/EventScheduled">
    <div itemprop="performer" itemscope itemtype="https://schema.org/MusicGroup">
      <meta itemprop="name" content="A Decade Under The Influence">
    </div>
    <div itemprop="location" itemscope itemtype="https://schema.org/Place">
      <meta itemprop="name" content="VENUE">
      <div itemprop="address" itemscope itemtype="https://schema.org/PostalAddress">
        <meta itemprop="streetAddress" content="STREET">
        <meta itemprop="addressLocality" content="CITY">
        <meta itemprop="addressRegion" content="Ontario">
        <meta itemprop="postalCode" content="POSTAL CODE">
        <meta itemprop="addressCountry" content="Canada">
      </div>
    </div>
    <div itemprop="offers" itemscope itemtype="https://schema.org/Offer">
      <link itemprop="url" href="TICKET URL">
      <meta itemprop="price" content="PRICE">
      <meta itemprop="priceCurrency" content="CAD">
      <meta itemprop="availability" content="https://schema.org/InStock">
    </div>
    <a class="links-list__item" href="TICKET URL" itemprop="url">
      <span class="links-list__link-text">DATE: VENUE, CITY</span>
      <img class="links-list__link-icon" src="img/ticket.png" width="24" height="24" alt="" />
    </a>
  </li>
</ul>
```

## After a show

1. Add the setlist to the top of the list in the "Past Setlists" popup, near the end of `index.html`:

   ```html
   <li>
     <a class="links-list__item" href="PLAYLIST URL">
       <span class="links-list__link-text">
         VENUE
         <span class="links-list__link-detail">CITY, DATE</span>
       </span>
       <img class="links-list__link-icon" src="img/play-button.png" width="24" height="24" alt="" />
     </a>
   </li>
   ```

2. Remove the show's `<li>` from the upcoming shows.

3. If that was the last one, replace the whole `<ul class="links-list">` in the "Upcoming Shows" section with the "No shows" ticket:

   ```html
   <div class="no-shows">
     <p class="no-shows__title">No shows booked. Yet.</p>
     <p class="no-shows__text">
       <a class="text-link"
         href="https://www.instagram.com/adecadeunderkaraoke?utm_source=website&utm_medium=social&utm_campaign=upcoming-shows">Follow us on Instagram</a>
       to hear about the next one.
     </p>
   </div>
   ```

## Running it locally

```bash
brew install serve
serve .
```

Then open `http://localhost:8080`.

## Making changes

1. Create a branch, and use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) for commit messages, such as `feat: add Hamilton show`.
2. Open a pull request into `main`.
3. Merge it. The site deploys automatically, usually within a couple of minutes.

Only `index.html`, `css/`, `img/`, `js/` and `music/` are published. Add any new top-level file or folder to `.github/workflows/static.yml`.

## Good to know

- **Doodle mode** is an easter egg: the button in the top corner lets visitors draw on the page while music plays.
- **Google Analytics** only loads after a visitor accepts cookies.
- **Outside services** are blocked unless they're listed in the `Content-Security-Policy` tag at the top of `index.html`. Inline scripts and styles are blocked too.

## CSS conventions

- Colours, type sizes, spacing and shadows are variables at the top of `css/main.css`. Use them instead of new values.
- Permanent Marker is for the tagline only, Londrina Solid is for headings only, and everything else is Roboto.
- Use `rem` for type, spacing and anything that holds text, `em` for breakpoints, and `px` for outlines, shadows, icons and the page's side margins.

## License

Copyright © Ryan Macdonald. All rights reserved. The code, artwork and content in this repository may not be copied, modified, distributed or reused without written permission.

Third-party libraries (normalize.css and MicroModal) remain under their own MIT licenses.
