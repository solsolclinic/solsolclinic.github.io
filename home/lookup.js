// Nothing is submitted or stored. All links remain usable without this script.
(() => {
    const get = id => document.getElementById(id);
    const field = get('query');
    const facets = [...document.querySelectorAll('[data-filter]')];
    const normalize = s => s.normalize('NFC').toLowerCase().replace(/[\s·,./?!()\-]/g, '');
    const aliases = [
        ['교통사고','자동차사고','교통 사고 후유증'],['불면','수면','잠이','잠을','잠들','잠은'],
        ['생리통','월경통'],['아이','어린이','소아'],['보약','기력'],['콧물','비염','재채기'],
        ['소화불량','소화가','소화기','체기','체했'],['산후','출산'],['불안','공황'],
        ['요통','허리'],['경추','목통증','목과어깨','일자목'],['비급여','가격','비용'],
        ['카톡','카카오톡'],['오시는길','위치','주소','길찾기'],['진료시간','영업시간','운영시간']
    ].map(set => set.map(normalize));
    const groups = [...document.querySelectorAll('[data-group]')].map(group => ({
        group,
        details:group.querySelector('details'),
        count:group.querySelector('h2 span, summary span'),
        links:[...group.querySelectorAll('li')].map(item => ({
            item,
            key:normalize(item.textContent + ' ' + item.dataset.terms)
        }))
    }));
    let filter = 'all';
    function update() {
        const raw = field.value.trim().toLowerCase();
        const query = normalize(raw);
        const parts = raw.split(/\s+/).map(normalize).filter(Boolean);
        function terms(word) {
            if (word === '잠') return ['수면','잠','불면'];
            return aliases.find(list => list.includes(word)) || [word];
        }
        const phrase = terms(query);
        const words = parts.map(terms);
        let total = 0;
        for (const {group, links, count, details} of groups) {
            let found = 0;
            const include = filter === 'all' || group.dataset.group === filter;
            for (const {item,key} of links) {
                const match = !raw || (!!query && (phrase.some(term => key.includes(term))
                    || words.every(list => list.some(word => key.includes(word)))));
                item.hidden = !include || !match;
                if (!item.hidden) found++;
            }
            count.textContent = String(found);
            group.hidden = !found;
            if (details) details.open = !!raw || filter !== 'all';
            total += found;
        }
        for (const btn of facets) btn.setAttribute('aria-pressed', String(btn.dataset.filter === filter));
        get('matches').textContent = (raw || filter !== 'all') ? '검색 결과 ' + total + '건' : '';
        get('no-match').hidden = total > 0;
        get('reset').hidden = !field.value;
    }
    function clear(all) {
        field.value = '';
        if (all) filter = 'all';
        field.focus();
        update();
    }
    for (const btn of facets) btn.addEventListener('click', () => {filter = btn.dataset.filter; update();});
    field.addEventListener('input', update);
    get('reset').addEventListener('click', () => clear(false));
    get('clear-all').addEventListener('click', () => clear(true));
    get('finder').hidden = false;
    update();
})();
