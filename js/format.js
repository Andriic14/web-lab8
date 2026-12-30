const LOCALE = "uk-UA";

const dateFormatter = new Intl.DateTimeFormat(LOCALE, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
});

const durationFormatter = new Intl.NumberFormat(LOCALE, {
    style: "unit",
    unit: "minute",
    unitDisplay: "short",
});

const pluralRules = new Intl.PluralRules(LOCALE);

export function formatDate(isoDate) {
    return dateFormatter.format(new Date(isoDate)).replace(/\s*р\.$/, "");
}

export function formatDuration(minutes) {
    return durationFormatter.format(minutes);
}

export function pluralize(count, [one, few, many]) {
    const forms = { one, few, many };
    return `${count} ${forms[pluralRules.select(count)]}`;
}

export function buildDetailsUrl(id, baseUrl) {
    const url = new URL("details.html", baseUrl);
    url.searchParams.set("id", id);
    return url.href;
}