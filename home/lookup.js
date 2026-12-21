// Nothing is submitted or stored. All links remain usable without this script.
(() => {
    const get = id => document.getElementById(id);
    const field = get('query');
    const facets = [...document.querySelectorAll('[data-filter]')];
    const normalize = s => s.normalize('NFC').toLowerCase().replace(/[\s·,./?!()\-]/g, '');
    const aliases = [
        ['교통사고','자동차사고','교통 사고 후유증','차사고'],['불면','불면증','수면장애','잠들기어려','잠이안와요','잠이안올때','자주깨요'],
        ['생리통','월경통'],['아이','어린이','소아'],['보약','기력'],['콧물','비염','재채기'],
        ['소화불량','소화가','소화기','체기','체했','더부룩'],['산후','출산'],['불안','공황'],
        ['요통','허리'],['목','경추','목통증','목과어깨','일자목','목이아플','목이뻐근','뒷목','목어깨'],['비급여','가격','비용'],
        ['카톡','카카오톡','카톡채널','카카오채널'],['오시는길','위치','주소','길찾기'],['진료시간','영업시간','운영시간','몇시까지','몇시에열어요'],
        ['알러지','알레르기'],['전화번호','연락처','전화문의'],
        ['비급여비용','비급여진료비','진료비용'],['주차','주차장','주차위치','주차가능','주차비','무료주차'],
        ['머리통증','두통'],['허리디스크','요추디스크'],['카카오톡문의','카톡문의','카카오톡채널']
    ].map(set => set.map(normalize));
    // Search only for the user's topic. These phrases never select a diagnosis.
    function topic(query) {
        if (/^잠(이|을)?(잘)?(안(와|오|올)|못자|못들|안들)/.test(query) ||
            /^잠들기(어려|힘들)/.test(query)) return '불면';
        if (/^(소화(가)?(잘)?안|체했|속이더부룩)/.test(query)) return '소화불량';
        if (/^(자다(가)?|새벽에|잠(이|에서)?)(자꾸|자주)?깨/.test(query)) return '자주깨요';
        const pain = /^(머리|허리|목|어깨|손목|발목|배)(이|가)?(너무|자주|계속)?(아파|아프|아픈|아플|통증|뻐근)/.exec(query);
        if (pain) return ({머리:'두통',배:'복통',목:'목통증'})[pain[1]] || pain[1];
        return query;
    }
    const groups = [...document.querySelectorAll('[data-group]')].map(group => ({
        group,
        details:group.querySelector('details'),
        count:group.querySelector('h2 span, summary span'),
        links:[...group.querySelectorAll('li')].map(item => ({
            item,
            title:normalize(item.textContent),
            // Avoid matching every article in a broad section such as '두통 · 통증'.
            key:normalize((group.dataset.group === 'column'
                ? item.textContent.replace(/^두통 · 통증/, '통증 ').replace(/^마음건강 · 수면/, '마음건강 ')
                : item.textContent) + ' ' + item.dataset.terms)
        }))
    }));
    let filter = 'all';
    function update() {
        const raw = field.value.trim().toLowerCase();
        const query = normalize(raw);
        const parts = raw.split(/\s+/).map(normalize).filter(Boolean);
        function terms(word) {
            if (word === '잠' || word === '수면') return ['수면','잠','불면'];
            return aliases.find(list => list.includes(word)) || [word];
        }
        // '목' on its own should not match '발목' or '손목'.
        function includesTerm(key, term) {
            if (term === '목') return /(^|[^발손])목/.test(key);
            return key.includes(term);
        }
        const subject = topic(query);
        const phrase = [...new Set([query, ...terms(subject)])];
        const words = parts.map(terms);
        let total = 0;
        for (const {group, links, count, details} of groups) {
            let found = 0;
            const include = filter === 'all' || group.dataset.group === filter;
            for (const {item,key,title} of links) {
                const match = !raw || query === title || (!!query && (phrase.some(term => includesTerm(key, term))
                    || (subject === query && words.length > 1 && words.every(list => list.some(word => includesTerm(key, word))))));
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
