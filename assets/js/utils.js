window.RMM = window.RMM || {}

RMM.$ = (sel, root = document) => root.querySelector(sel)
RMM.$$ = (sel, root = document) => Array.from(root.querySelectorAll(sel))
RMM.h = (tag, attrs = {}, children = []) => {
	const el = document.createElement(tag)
	for (const [k, v] of Object.entries(attrs)) {
		if (k === 'class') el.className = v
		else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v)
		else el.setAttribute(k, String(v))
	}
	for (const child of children) el.append(child)
	return el
}

RMM.money = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
RMM.stars = (value) => {
	const wrap = RMM.h('span', { class: 'stars', 'aria-label': `${value.toFixed(1)} out of 5` })
	for (let i = 1; i <= 5; i++) wrap.append(RMM.h('span', { class: `star ${i <= Math.round(value) ? 'filled' : ''}` }))
	return wrap
}


