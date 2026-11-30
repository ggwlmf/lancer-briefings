<template>
	<main class="combat-logs" :class="{ 'combat-logs--animated': animate }">
		<div class="logs-heading">
			<div class="logs-title clipped-medium-backward">
				<img src="/icons/events.svg" alt="" />
				<h1>Combat Logs</h1>
			</div>
			<p class="logs-source">Learn to Play Lancer // 3 players</p>
		</div>

		<div v-if="events.length" class="combat-layout">
			<!-- CỘT TRÁI: DANH SÁCH COMBAT -->
			<div class="combat-list" role="tablist" aria-label="Combat Logs">
				<button v-for="(event, index) in events" :key="event.slug" type="button" class="combat-heading"
					:class="{ 'is-active': selectedSlug === event.slug }" role="tab"
					:aria-selected="selectedSlug === event.slug" @click="selectEvent(event.slug)">
					<span class="combat-meta">
						<span>Combat {{ String(index + 1).padStart(2, '0') }}</span>
						<span>{{ event.time }}</span>
					</span>
					<span class="combat-location">{{ event.location }}</span>
					<span class="combat-title">{{ event.title }}</span>
					<img v-if="event.thumbnail" :src="event.thumbnail" alt="" class="combat-mark" />
				</button>
			</div>

			<!-- CỘT PHẢI: CHI TIẾT COMBAT -->
			<div v-if="activeEvent" class="combat-detail" role="tabpanel">
				<div class="detail-header">
					<div class="detail-meta-top">
						<span>{{ activeEvent.location }}</span>
						<span>{{ activeEvent.time }}</span>
					</div>
					<h2>{{ activeEvent.title }}</h2>
				</div>
				<div class="detail-content">
					<vue-markdown-it :source="activeEvent.content" class="markdown combat-brief" />
				</div>
			</div>
			<div v-else class="combat-detail empty-state">
				<p>Chọn một Combat Log để xem chi tiết</p>
			</div>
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
		return {
			selectedSlug: this.events.length > 0 ? this.events[0].slug : null,
		};
	},
	computed: {
		activeEvent() {
			return this.events.find((e) => e.slug === this.selectedSlug);
		},
	},
	methods: {
		selectEvent(slug) {
			this.selectedSlug = slug;
		},
	},
};
</script>

<style scoped>
.combat-logs {
	--log-line: rgb(125 187 187 / 35%);
	width: min(92rem, calc(100vw - 114px));
	/* Giới hạn chiều cao để không tràn Foundry VTT */
	height: calc(100vh - 120px);
	display: flex;
	flex-direction: column;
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
	flex-shrink: 0;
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
.combat-title,
.detail-header h2 {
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
.combat-location,
.detail-meta-top {
	font-family: "Inconsolata", monospace;
	font-weight: 700;
	text-transform: uppercase;
	letter-spacing: 0.1em;
}

.logs-source {
	color: var(--primary-color);
}

/* ===== LAYOUT CHÍNH ===== */
.combat-layout {
	display: flex;
	gap: 1.25rem;
	flex: 1;
	min-height: 0;
	/* Cần thiết để flex child có thể scroll độc lập */
}

/* ===== CỘT TRÁI: DANH SÁCH ===== */
.combat-list {
	flex: 0 0 380px;
	/* Chiều rộng cố định cho danh sách */
	display: flex;
	flex-direction: column;
	gap: 1rem;
	overflow-y: auto;
	padding-right: 0.5rem;
	min-height: 0;
	scrollbar-width: thin;
}

.combat-heading {
	position: relative;
	isolation: isolate;
	display: block;
	width: 100%;
	min-height: 8rem;
	overflow: hidden;
	padding: 1.25rem calc(var(--combat-inset, 1rem) + 1rem) 1.25rem var(--combat-inset, 1rem);
	border: 1px solid var(--log-line);
	border-top: 2px solid var(--log-line);
	background: var(--secondary-color);
	color: inherit;
	font: 1rem/1.35 "Titillium Web", sans-serif;
	text-align: left;
	cursor: pointer;
	transition: all 0.2s ease-in-out;
}

.combat-heading:hover {
	background-color: rgb(125 187 187 / 9%);
	border-color: var(--primary-color);
}

.combat-heading.is-active {
	background-color: rgb(125 187 187 / 15%);
	border-top: 2px solid var(--primary-color);
	border-left: 3px solid var(--primary-color);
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
	margin-bottom: 1rem;
	color: var(--primary-color);
	font-size: 0.85rem;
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
	font-size: clamp(1.3rem, 2vw, 1.8rem);
	line-height: 1.1;
	letter-spacing: 0.035em;
	position: relative;
	z-index: 1;
}

.combat-mark {
	position: absolute;
	z-index: 0;
	inset: auto -0.65rem -1.8rem auto;
	width: 6rem;
	filter: brightness(0) invert(1);
	opacity: 0.05;
	pointer-events: none;
}

/* ===== CỘT PHẢI: CHI TIẾT ===== */
.combat-detail {
	flex: 1;
	min-width: 0;
	display: flex;
	flex-direction: column;
	background: var(--secondary-color);
	border: 1px solid var(--log-line);
	border-top: 2px solid var(--primary-color);
	animation: fadeIn 0.3s ease-out;
}

.detail-header {
	padding: 1.5rem var(--combat-inset, 2rem);
	border-bottom: 1px solid var(--log-line);
	background: repeating-linear-gradient(135deg, transparent 0 12px, rgb(125 187 187 / 6%) 12px 13px);
	flex-shrink: 0;
}

.detail-meta-top {
	display: flex;
	justify-content: space-between;
	color: var(--primary-color);
	margin-bottom: 0.5rem;
	font-size: 0.85rem;
}

.detail-header h2 {
	margin: 0;
	font-size: clamp(1.8rem, 3vw, 2.8rem);
	line-height: 1.1;
	color: var(--text-location);
}

.detail-content {
	flex: 1;
	overflow-y: auto;
	padding: 0;
	min-height: 0;
	scrollbar-width: thin;
}

/* Ghi đè style markdown cho khớp với layout mới */
.detail-content :deep(.combat-brief) {
	height: auto;
	padding: 1.5rem var(--combat-inset, 2rem);
	border: 0;
	line-height: 1.6;
}

.detail-content :deep(.combat-brief h3) {
	margin: 1.5rem 0 0.5rem;
	color: var(--primary-color);
	font-family: "Inconsolata", monospace;
	font-size: 1rem;
	letter-spacing: 0.12em;
	text-transform: uppercase;
}

.detail-content :deep(.combat-brief p) {
	margin: 0 0 0.85rem;
}

.detail-content :deep(.combat-brief li + li) {
	margin-top: 0.35rem;
}

.detail-content :deep(.combat-brief li strong) {
	color: var(--primary-color);
}

.detail-content :deep(.combat-brief blockquote) {
	margin: 1rem 0;
	padding: 0.85rem 1rem;
	border-left: 3px solid var(--primary-color);
	background: rgb(125 187 187 / 9%);
	color: inherit;
	font-style: normal;
}

.detail-content :deep(.combat-brief blockquote p) {
	margin: 0;
}

.empty-state {
	align-items: center;
	justify-content: center;
	color: var(--text-mission-title);
	font-family: "Inconsolata", monospace;
	border-style: dashed;
	opacity: 0.6;
}

/* ===== ANIMATIONS & RESPONSIVE ===== */
.combat-logs--animated .combat-heading {
	animation: slideInFromTopFade 0.4s ease-out both;
}

.combat-logs--animated .combat-heading:nth-child(2) {
	animation-delay: 0.08s;
}

@keyframes fadeIn {
	from {
		opacity: 0;
		transform: translateX(10px);
	}

	to {
		opacity: 1;
		transform: translateX(0);
	}
}

@media (max-width: 850px) {
	.combat-layout {
		flex-direction: column;
	}

	.combat-list {
		flex: 0 0 auto;
		max-height: 300px;
		width: 100%;
		padding-right: 0;
	}

	.combat-detail {
		flex: 1;
	}
}

@media (prefers-reduced-motion: reduce) {

	.combat-heading,
	.combat-detail {
		transition: none;
		animation: none;
	}

	.combat-logs--animated .combat-heading {
		animation: none;
	}
}
</style>
