<template>
	<main class="combat-logs" :class="{ 'combat-logs--animated': animate }">
		<div class="logs-heading">
			<div class="logs-title clipped-medium-backward">
				<img src="/icons/events.svg" alt="" />
				<h1>Combat Logs</h1>
			</div>
			<p class="logs-source">Learn to Play Lancer // 3 players</p>
		</div>
		<div v-if="selected" class="combat-layout">
			<div class="combat-list">
				<article v-for="(event, index) in events" :key="event.slug" class="combat-entry"
					:class="{ 'is-selected': event.slug === selected.slug }">
					<h2>
						<button type="button" class="combat-heading" :aria-pressed="event.slug === selected.slug"
							aria-controls="combat-detail" @click="selectedSlug = event.slug">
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
				</article>
			</div>
			<section id="combat-detail" class="combat-detail" :aria-labelledby="`combat-${selected.slug}`">
				<vue-markdown-it :key="selected.slug" :source="selected.content" class="markdown combat-brief" />
			</section>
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
		return { selectedSlug: null };
	},
	computed: {
		// The first combat is shown until another one is picked.
		selected() {
			return this.events.find((event) => event.slug === this.selectedSlug) || this.events[0] || null;
		},
	},
};
</script>

<style scoped>
.combat-logs {
	--log-line: rgb(125 187 187 / 35%);
	--combat-inset: 1.75rem;
	width: min(92rem, calc(100vw - 114px));
	margin: 3rem 0.75rem 2rem;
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

/* Fixed-height two-pane layout: list of combats on the left, selected brief on the right.
   The height never depends on the brief length, so the page always fits the frame. */
.combat-layout {
	display: grid;
	grid-template-columns: minmax(16rem, 26rem) minmax(0, 1fr);
	gap: 1.25rem;
	height: 42rem;
}

.combat-list {
	display: flex;
	flex-direction: column;
	gap: 1.25rem;
	min-height: 0;
	overflow-x: hidden;
	overflow-y: auto;
}

.combat-entry {
	flex: none;
	min-width: 0;
	border: 1px solid var(--log-line);
	border-top: 2px solid var(--primary-color);
	background: var(--secondary-color);
}

.combat-entry.is-selected {
	border-color: var(--primary-color);
}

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
.combat-heading[aria-pressed="true"] {
	background-color: rgb(125 187 187 / 12%);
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
	font-size: 1.75rem;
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
	transform: translateX(-2px) rotate(-45deg);
}

.combat-heading[aria-pressed="true"] .combat-chevron {
	border-color: var(--primary-color);
	background: rgb(125 187 187 / 18%);
}

.combat-detail {
	display: flex;
	flex-direction: column;
	min-width: 0;
	min-height: 0;
	border: 1px solid var(--log-line);
	border-top: 2px solid var(--primary-color);
	background: var(--secondary-color);
}

.combat-detail :deep(.combat-brief) {
	flex: 1 1 0;
	height: auto;
	min-height: 0;
	overflow-x: hidden;
	overflow-y: auto;
	padding: 0.75rem var(--combat-inset) 1.65rem;
	border: 0;
	line-height: 1.5;
	animation: combat-fade 240ms ease both;
}

.combat-detail :deep(.combat-brief h3) {
	margin: 1rem 0 0.35rem;
	color: var(--primary-color);
	font-family: "Inconsolata", monospace;
	font-size: 0.95rem;
	letter-spacing: 0.12em;
	text-transform: uppercase;
}

.combat-detail :deep(.combat-brief p) {
	margin: 0 0 0.65rem;
}

.combat-detail :deep(.combat-brief li + li) {
	margin-top: 0.25rem;
}

.combat-detail :deep(.combat-brief li strong) {
	color: var(--primary-color);
}

.combat-detail :deep(.combat-brief blockquote) {
	margin: 0.85rem 0 0;
	padding: 0.65rem 0.85rem;
	border-left: 2px solid var(--primary-color);
	background: rgb(125 187 187 / 9%);
	color: inherit;
	font-style: normal;
}

.combat-detail :deep(.combat-brief blockquote p) {
	margin: 0;
}

@keyframes combat-fade {
	from {
		opacity: 0;
	}

	to {
		opacity: 1;
	}
}

.combat-logs--animated .combat-entry {
	animation: slideInFromTopFade 0.4s ease-out both;
}

.combat-logs--animated .combat-entry:nth-child(2) {
	animation-delay: 0.08s;
}

@media (max-width: 850px) {
	.combat-layout {
		grid-template-columns: minmax(0, 1fr);
		grid-template-rows: auto minmax(0, 28rem);
		height: auto;
	}

	.combat-list {
		overflow: visible;
	}
}

@media (prefers-reduced-motion: reduce) {
	.combat-detail :deep(.combat-brief),
	.combat-logs--animated .combat-entry {
		animation: none;
	}
}
</style>
