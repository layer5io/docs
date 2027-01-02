// Adapted from code by Matt Walters https://www.mattwalters.net/posts/2018-03-28-hugo-and-lunr/

(function ($) {
    'use strict';
  
    $(document).ready(function () {
      const $searchInput = $('.td-search input');
      const $searchResults = $('.td-offline-search-results');
      //
      // Register handler
      //
  
      $searchInput.on('change', (event) => {
        render($(event.target));
  
        // Hide keyboard on mobile browser
        // $searchInput.blur();
      });
  
      // Prevent reloading page by enter key on sidebar search.
      $searchInput.closest('form').on('submit', () => {
        return false;
      });
  
      //
      // Lunr
      //
  
      let idx = null; // Lunr index
      let indexPipeline = null; // Pipeline that processed the indexed text
      const resultDetails = new Map(); // Will hold the data for the search results (titles and summaries)
  
      // Set up for an Ajax call to request the JSON data file that is created by Hugo's build process
      $.ajax($searchInput.data('offline-search-index-json-src')).then((data) => {
        idx = lunr(function () {
          this.ref('ref');
          indexPipeline = this.pipeline;
  
          // If you added more searchable fields to the search index, list them here.
          // Here you can specify searchable fields to the search index - e.g. individual toxonomies for you project
          // With "boost" you can add weighting for specific (default weighting without boost: 1)
          this.field('title', { boost: 5 });
          this.field('categories', { boost: 3 });
          this.field('tags', { boost: 3 });
          // this.field('projects', { boost: 3 }); // example for an individual toxonomy called projects
          this.field('description', { boost: 2 });
          this.field('body');
  
          data.forEach((doc) => {
            this.add(doc);
  
            resultDetails.set(doc.ref, {
              title: doc.title,
              excerpt: doc.excerpt,
            });
          });
        });
  
        $searchInput.trigger('change');
      });
  
      const render = ($targetSearchInput) => {
        //
        // Dispose existing popover
        //
  
        bootstrap.Popover.getInstance($targetSearchInput[0])?.dispose();
  
        //
        // Search
        //
        const searchQuery = $targetSearchInput.val();
        if (idx === null || searchQuery === "") {
          return;
        }
  
        const results = idx
          .query((q) => {
            // Every term below is REQUIRED, so drop what the index does not contain: stop
            // words and surrounding punctuation. If nothing is left, search as typed.
            const toTerms = (pipeline) =>
              lunr.tokenizer(searchQuery.toLowerCase()).flatMap((token) => {
                // The index pipeline also trims a leading wildcard ("*anvas"): put it back.
                const wildcard = token.toString().startsWith('*') ? '*' : '';
                return pipeline
                  .run([token])
                  .map((term) => term.toString())
                  .filter((term) => term !== '')
                  .map((term) => wildcard + term);
              });
            let terms = toTerms(indexPipeline);
            if (terms.length === 0) {
              terms = toTerms(idx.pipeline);
            }
            terms.forEach((queryString) => {
              q.term(queryString, { boost: 100 });
              q.term(queryString, {
                presence: lunr.Query.presence.REQUIRED,
                wildcard: lunr.Query.wildcard.TRAILING,
                boost: 10,
              });
            });
          })
          .slice(0, $targetSearchInput.data('offline-search-max-results'));
  
        //
        // Make result html
        //
  
        const $html = $('<div>');
  
        $html.append(
          $('<div>')
            .css({
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '1em',
            })
            .append(
              $('<span>').text('Search results').css({ fontWeight: 'bold' })
            )
            .append(
              $('<span>').addClass('td-offline-search-results__close-button')
            )
        );
  
        const $searchResultBody = $('<div>').css({
          maxHeight: `calc(100vh - ${
            $targetSearchInput.offset().top - $(window).scrollTop() + 180
          }px)`,
          overflowY: 'auto',
        });
        $html.append($searchResultBody);
  
        if (results.length === 0) {
          $searchResultBody.append(
            $('<p>').text(`No results found for query "${searchQuery}"`)
          );
        } else {
          results.forEach((r) => {
            const doc = resultDetails.get(r.ref);
            const href = resolveSearchResultHref(
              $targetSearchInput.data('offline-search-base-href'),
              r.ref
            );
  
            const $entry = $('<div>').addClass('mt-4');
  
            $entry.append(
              $('<small>').addClass('d-block text-muted').text(r.ref)
            );
  
            $entry.append(
              $('<a>')
                .addClass('d-block')
                .css({
                  fontSize: '1.2rem',
                })
                .attr('href', href)
                .text(doc.title)
            );
  
            $entry.append($('<p>').text(doc.excerpt));
  
            $searchResultBody.append($entry);
          });
        }
  
        $targetSearchInput.one('shown.bs.popover', () => {
          $('.td-offline-search-results__close-button').on('click', () => {
            $targetSearchInput.val('');
            $targetSearchInput.trigger('change');
          });
        });
  
        const popover = new bootstrap.Popover($targetSearchInput, {
          content: $html[0],
          html: true,
          customClass: 'td-offline-search-results',
          placement: 'bottom',
        });
        popover.show();
      };

      const resolveSearchResultHref = (baseHref, ref) => {
        if (!ref || typeof ref !== 'string') return ref;
        if (/^(?:[a-z]+:)?\/\//i.test(ref)) return ref;
        if (/^(?:data:|mailto:|tel:|#)/i.test(ref)) return ref;

        const basePath = new URL(baseHref || '/', window.location.origin)
          .pathname
          .replace(/\/+$/, '/');

        if (ref.startsWith('/')) {
          const baseWithoutTrailingSlash = basePath.replace(/\/$/, '');

          if (
            basePath === '/' ||
            ref === baseWithoutTrailingSlash ||
            ref.startsWith(basePath)
          ) {
            return ref;
          }

          return `${basePath}${ref.replace(/^\//, '')}`;
        }

        const resolvedUrl = new URL(ref, new URL(basePath, window.location.origin));
        return `${resolvedUrl.pathname}${resolvedUrl.search}${resolvedUrl.hash}`;
      };

      //Bring focus to search bar
      $(document).on('keydown', function (event) {
        if (event.key === '/' && !(document.activeElement instanceof HTMLInputElement)) {
          event.preventDefault();
          $searchInput.focus();
        }
      });

      $(document).on('click', function (event) {
        if (!$(event.target).closest('.td-search').length) {
          // Clicked outside the search panel
          $searchInput.val('');
          $searchInput.trigger('change');
        }
      });

      //close the search panel when the ESC key is pressed
      $(document).on('keydown', function (event) {
        if (event.key === 'Escape') {
          $searchInput.val('');
          $searchInput.trigger('change');
        }
      });


    });
  })(jQuery);
