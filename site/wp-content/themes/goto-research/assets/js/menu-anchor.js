/* Close the mobile menu when a link to a section of the current page is tapped. */
document.addEventListener('click', function (event) {
	'use strict';

	var link = event.target.closest('.wp-block-navigation__responsive-container.is-menu-open a[href*="#"]');
	if (!link || link.pathname !== window.location.pathname) {
		return;
	}
	var close = link.closest('.is-menu-open').querySelector('.wp-block-navigation__responsive-container-close');
	if (close) {
		close.click();
	}
});
