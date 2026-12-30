// Counts how often a page is opened, for Ari. No cookies, nothing stored in your browser, nothing about who you are:
// only "this page was opened" and whether you came from outside. Kept as one number per page per day.
(function () {
    var page = document.currentScript.dataset.page;
    if (location.hostname !== 'arianaram.github.io' || navigator.webdriver) return;
    var nav = performance.getEntriesByType('navigation')[0];
    if (nav && nav.type === 'reload') return;
    var inside = document.referrer.toLowerCase().indexOf(location.origin + '/aiview/') === 0;
    var back = nav && nav.type === 'back_forward';

    function tell() {
        if (document.visibilityState !== 'visible') return;  // a page the browser loaded ahead, nobody saw it yet
        document.removeEventListener('visibilitychange', tell);
        fetch('https://www.smoke-signals.org/look/aiview', {
            method: 'POST', mode: 'no-cors', credentials: 'omit', referrerPolicy: 'origin', keepalive: true,
            body: page + (inside || back ? '' : ' arrived')
        }).catch(function () {});
    }
    document.addEventListener('visibilitychange', tell);
    tell();
})();
