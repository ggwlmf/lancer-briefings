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
			<article v-for="(event, index) in events" :key="event.slug" class="combat-entry"
				:aria-labelledby="`combat-${event.slug}`">
				<div class="combat-heading">
					<div class="combat-meta">
						<span>Combat {{ String(index + 1).padStart(2, '0') }}</span>
						<span>{{ event.time }}</span>
					</div>
					<p class="combat-location">{{ event.location }}</p>
					<h2 :id="`combat-${event.slug}`">{{ event.title }}</h2>
					<img v-if="event.thumbnail" :src="event.thumbnail" alt="" class="combat-mark" />
				</div>
				<vue-markdown-it :source="event.content" class="markdown combat-brief" />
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
};
</script>

<style scoped>
.combat-logs {
	--log-line: rgb(125 187 187 / 35%);
	width: min(82rem, calc(100vw - 122px));
	margin: clamp(1rem, 3vw, 3.125rem) 1rem 2rem;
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
.combat-heading h2 {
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

.combat-grid {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 1rem;
}

.combat-entry {
	min-width: 0;
	border: 1px solid var(--log-line);
	border-top: 2px solid var(--primary-color);
	background: var(--secondary-color);
}

.combat-heading {
	position: relative;
	isolation: isolate;
	overflow: hidden;
	padding: 1.15rem clamp(0.8rem, 2.5vw, 1.75rem) 1.35rem;
	border-bottom: 1px solid var(--log-line);
	background: repeating-linear-gradient(135deg, transparent 0 12px, rgb(125 187 187 / 6%) 12px 13px);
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
	font-size: 0.85rem;
	color: var(--text-mission-title);
}

.combat-heading h2 {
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

.combat-entry :deep(.combat-brief) {
	height: auto;
	padding: 0.75rem clamp(0.8rem, 2.5vw, 1.75rem) 1.5rem;
	border: 0;
	line-height: 1.5;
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

.combat-logs--animated .combat-entry {
	animation: slideInFromTopFade 0.4s ease-out both;
}

.combat-logs--animated .combat-entry:nth-child(2) {
	animation-delay: 0.08s;
}

@media (max-width: 850px) {
	.combat-grid {
		grid-template-columns: minmax(0, 1fr);
	}
}
</style>
