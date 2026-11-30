<template>
	<main class="combat-logs" :class="{ 'combat-logs--animated': animate }">
		<div class="logs-heading">
			<div class="logs-title clipped-medium-backward">
				<img src="/icons/events.svg" alt="" />
				<h1>Combat Logs</h1>
			</div>
			<p class="logs-source">Learn to Play Lancer // 3 players</p>
		</div>
		<div v-if="events.length" class="combat-grid">
			<article
				v-for="(event, index) in events"
				:key="event.slug"
				class="combat-entry"
				:class="{ 'is-expanded': openCombats[event.slug] }"
				:aria-labelledby="`combat-${event.slug}`"
			>
				<h2>
					<button
						type="button"
						class="combat-heading"
						:aria-expanded="!!openCombats[event.slug]"
						:aria-controls="`brief-${event.slug}`"
						@click="openCombats[event.slug] = !openCombats[event.slug]"
					>
						<span class="combat-meta">
							<span>Combat {{ String(index + 1).padStart(2, '0') }}</span>
							<span>{{ event.time }}</span>
						</span>
						<span class="combat-location">{{ event.location }}</span>
						<span :id="`combat-${event.slug}`" class="combat-title">{{ event.title }}</span>
						<img v-if="event.thumbnail" :src="event.thumbnail" alt="" class="combat-mark" />
						<span class="combat-chevron" aria-hidden="true"></span>
					</button>
				</h2>
				<div
					:id="`brief-${event.slug}`"
					class="combat-panel"
					:class="{ 'is-open': openCombats[event.slug] }"
					:inert="openCombats[event.slug] ? null : ''"
				>
					<div class="combat-panel-inner">
						<vue-markdown-it :source="event.content" class="markdown combat-brief" />
					</div>
				</div>
			</article>
		</div>
	</main>
</template>

<script>
import { VueMarkdownIt } from "@f3ve/vue-markdown-it";

export default {
	components: { VueMarkdownIt },
	inheritAttrs: false,
	props: {
		animate: {
			type: Boolean,
			required: true,
		},
		events: {
			type: Array,
			required: true,
		},
	},
	data() {
		return { openCombats: {} };
	},
};
</script>

<style scoped>
.combat-logs {
	--log-line: rgb(125 187 187 / 35%);
	width: min(92rem, calc(100vw - 114px));
	margin: clamp(1rem, 3vw, 3.125rem) 0.75rem 2rem;
	color: var(--text-location);
	font-family: "Titillium Web", sans-serif;
}

.logs-heading {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 0.75rem 1.25rem;
	margin-bottom: 0.75rem;
}

.logs-title {
	display: flex;
	align-items: center;
	gap: 0.625rem;
	padding: 0.55rem 3.5rem 0.55rem 1rem;
	background: var(--primary-color);
	color: var(--text-headers);
}

.logs-title img {
	width: 2rem;
	height: 2rem;
}

.logs-title h1,
.combat-title {
	font-family: "Big Shoulders Display", sans-serif;
	font-weight: 800;
	text-transform: uppercase;
}

.logs-title h1 {
	font-size: 1.625rem;
	letter-spacing: 0.09em;
}

.logs-source,
.combat-meta,
.combat-location {
	font-family: "Inconsolata", monospace;
	font-weight: 700;
	text-transform: uppercase;
	letter-spacing: 0.1em;
}

.logs-source {
	color: var(--primary-color);
}

/* ========== GRID CHÍNH ========== */
.combat-grid {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 1.25rem;
	align-items: start;
}

.combat-entry {
	--combat-inset: clamp(0.9rem, 2.5vw, 2rem);
	min-width: 0;
	border: 1px solid var(--log-line);
	border-top: 2px solid var(--primary-color);
	background: var(--secondary-color);

	/* internal layout: mặc định dọc */
	display: flex;
	flex-direction: column;
}

/* ========== KHI MỞ: CHIẾM TOÀN BỘ HÀNG ========== */
.combat-entry.is-expanded {
	grid-column: 1 / -1;     /* kéo dài sang phải hết container */
	flex-direction: row;      /* header trái, nội dung phải */
	align-items: stretch;
}

.combat-entry.is-expanded .combat-heading {
	flex: 0 0 340px;          /* header cố định bên trái */
	width: 340px;
	min-height: auto;
	border-right: 1px solid var(--log-line);
	border-bottom: none;
	padding-bottom: 1.35rem;
}

.combat-entry.is-expanded .combat-panel {
	flex: 1;
	min-width: 0;
}

/* ========== HEADING ========== */
.combat-heading {
	position: relative;
	isolation: isolate;
	display: block;
	width: 100%;
	min-height: 9rem;
	overflow: hidden;
	padding: 1.35rem calc(var(--combat-inset) + 2.5rem) 1.55rem var(--combat-inset);
	border: 0;
	background: repeating-linear-gradient(135deg, transparent 0 12px, rgb(125 187 187 / 6%) 12px 13px);
	color: inherit;
	font: 1rem/1.35 "Titillium Web", sans-serif;
	text-align: left;
	cursor: pointer;
}

.combat-heading:hover,
.combat-heading[aria-expanded="true"] {
	background-color: rgb(125 187 187 / 9%);
}

.combat-heading:focus-visible {
	outline: 2px solid var(--primary-color);
	outline-offset: -4px;
}

.combat-meta {
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem 0.8rem;
	align-items: center;
	margin-bottom: 1.5rem;
	color: var(--primary-color);
}

.combat-meta span:last-child {
	padding: 0.15rem 0.45rem;
	border: 1px solid var(--log-line);
}

.combat-location {
	display: block;
	font-size: 0.85rem;
	color: var(--text-mission-title);
}

.combat-title {
	display: block;
	margin-top: 0.25rem;
	font-size: clamp(1.5rem, 2.5vw, 2.4rem);
	line-height: 1.1;
	letter-spacing: 0.035em;
}

.combat-mark {
	position: absolute;
	z-index: -1;
	inset: auto -0.65rem -1.8rem auto;
	width: 8rem;
	filter: brightness(0) invert(1);
	opacity: 0.09;
}

.combat-chevron {
	position: absolute;
	top: 1.25rem;
	right: var(--combat-inset);
	display: grid;
	place-items: center;
	width: 1.75rem;
	height: 1.75rem;
	border: 1px solid var(--log-line);
	color: var(--primary-color);
}

.combat-chevron::before {
	content: "";
	width: 0.5rem;
	height: 0.5rem;
	border: solid currentColor;
	border-width: 0 2px 2px 0;
	transform: translateY(-2px) rotate(45deg);
	transition: transform 240ms ease;
}

.combat-heading[aria-expanded="true"] .combat-chevron::before {
	transform: translateY(2px) rotate(225deg);
}

/* ========== PANEL ========== */
.combat-panel {
	display: grid;
	grid-template-rows: 0fr;
	visibility: hidden;
	transition: grid-template-rows 240ms ease, visibility 240ms;
}

.combat-panel.is-open {
	grid-template-rows: 1fr;
	visibility: visible;
}

.combat-panel-inner {
	min-height: 0;
	overflow: hidden;
}

.combat-entry :deep(.combat-brief) {
	height: auto;
	max-height: 40rem;
	overflow-x: hidden;
	overflow-y: auto;
	padding: 0.75rem var(--combat-inset) 1.65rem;
	border: 0;
	border-top: 1px solid var(--log-line);
	line-height: 1.5;
}

.combat-entry.is-expanded :deep(.combat-brief) {
	border-top: none;
}

.combat-entry :deep(.combat-brief h3) {
	margin: 1rem 0 0.35rem;
	color: var(--primary-color);
	font-family: "Inconsolata", monospace;
	font-size: 0.95rem;
	letter-spacing: 0.12em;
	text-transform: uppercase;
}

.combat-entry :deep(.combat-brief p) {
	margin: 0 0 0.65rem;
}

.combat-entry :deep(.combat-brief li + li) {
	margin-top: 0.25rem;
}

.combat-entry :deep(.combat-brief li strong) {
	color: var(--primary-color);
}

.combat-entry :deep(.combat-brief blockquote) {
	margin: 0.85rem 0 0;
	padding: 0.65rem 0.85rem;
	border-left: 2px solid var(--primary-color);
	background: rgb(125 187 187 / 9%);
	color: inherit;
	font-style: normal;
}

.combat-entry :deep(.combat-brief blockquote p) {
	margin: 0;
}

.combat-logs--animated .combat-entry {
	animation: slideInFromTopFade 0.4s ease-out both;
}

.combat-logs--animated .combat-entry:nth-child(2) {
	animation-delay: 0.08s;
}

/* ========== RESPONSIVE ========== */
@media (max-width: 850px) {
	.combat-grid {
		grid-template-columns: minmax(0, 1fr);
	}

	/* Trên mobile: khi mở vẫn xếp dọc để không bị bóp méo */
	.combat-entry.is-expanded {
		flex-direction: column;
	}

	.combat-entry.is-expanded .combat-heading {
		flex: none;
		width: 100%;
		border-right: none;
		border-bottom: 1px solid var(--log-line);
	}
}

@media (prefers-reduced-motion: reduce) {
	.combat-panel,
	.combat-chevron::before {
		transition: none;
	}

	.combat-logs--animated .combat-entry {
		animation: none;
	}
}
</style>
