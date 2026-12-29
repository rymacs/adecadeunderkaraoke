# A Decade Under The Influence

This is a simple website built with plain HTML, CSS, and JavaScript, deployed using GitHub Pages. The website is auto-deployed whenever changes are pushed to the main branch.

## Features

- **Static Site**: Built using plain HTML, CSS, and JavaScript.
- **Responsive Design**: Designed to look good on all screen sizes.
- **GitHub Pages**: Hosted and deployed automatically via GitHub Pages.

## Deployment

This site is deployed using GitHub Pages with auto-deploy enabled. Any changes pushed to the `main` branch are automatically built and deployed.

### Local Development

To preview and edit the website locally:

1. Clone the repository:

   ```bash
   git clone git@github.com:rymacs/adecadeunderkaraoke.git
   cd adecadeunderkaraoke
   ```

2. Install dependencies and start the development server:

   ```bash
   brew install serve
   serve .
   ```

3. Open the local development server in your browser (usually `http://localhost:8080` by default).

### CSS Conventions

- Colours, type sizes, spacing and shadows are variables at the top of `css/main.css`. Use them instead of new values.
- Permanent Marker is for the tagline only, Londrina Solid is for headings only, and everything else is Roboto.
- Use `rem` for type, spacing and anything that holds text, `em` for breakpoints, and `px` for outlines, shadows, icons and the page's side margins.

### Adding a Show

In `index.html`, replace the whole `<div class="no-shows">` block with this list, updating every value. Include the UTC offset in `startDate` (Toronto is `-05:00` in winter, `-04:00` in summer).

```html
<ul class="links-list">
  <li itemprop="event" itemscope itemtype="https://schema.org/MusicEvent">
    <meta itemprop="name" content="A Decade Under The Influence: Live Band Emo Karaoke">
    <meta itemprop="startDate" content="YYYY-MM-DDT18:30-05:00">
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
    <a class="links-list__item" href="TICKET URL" itemprop="url">
      <span class="links-list__link-text">DATE: VENUE, CITY</span>
      <img class="links-list__link-icon" src="img/ticket.png" width="24" height="24" alt="" />
    </a>
  </li>
</ul>
```

### Deployment Notes

- Only `index.html`, `css/`, `img/`, `js/` and `music/` are published. Add any new top-level file or folder to `.github/workflows/static.yml`.

- Ensure your changes are pushed to the `main` branch.
- GitHub Pages will automatically deploy the updated site.

## Contributing

If you wish to contribute:

1. Create a new branch for your changes:
   ```bash
   git checkout -b feature/your-feature-name
   ```
1. Commit your changes using [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):
   ```bash
   git commit -m "feat: Add your feature description"
   ```
1. Push your branch:
   ```bash
   git push origin feature/your-feature-name
   ```
1. Open a pull request.

## License

Copyright © Ryan Macdonald. All rights reserved. The code, artwork and content in this repository may not be copied, modified, distributed or reused without written permission.

Third-party libraries (normalize.css and MicroModal) remain under their own MIT licenses.

## Feedback and Issues

For feedback or to report issues, please open an issue in the [GitHub repository](https://github.com/rymacs/adecadeunderkaraoke/issues).

## Acknowledgments

- Hosted with ❤️ on [GitHub Pages](https://pages.github.com/).
