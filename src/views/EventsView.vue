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
			<!-- CHÚ Ý DÒNG NÀY: Thêm :class="{ 'is-expanded': openCombats[event.slug] }" -->
			<article 
				v-for="(event, index) in events" 
				:key="event.slug" 
				class="combat-entry"
				:class="{ 'is-expanded': openCombats[event.slug] }"
				:aria-labelledby="`combat-${event.slug}`"
			>
				<h2>
					<button type="button" class="combat-heading" :aria-expanded="!!openCombats[event.slug]"
						:aria-controls="`brief-${event.slug}`" @click="openCombats[event.slug] = !openCombats[event.slug]">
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
				<div :id="`brief-${event.slug}`" class="combat-panel" :class="{ 'is-open': openCombats[event.slug] }"
					:inert="openCombats[event.slug] ? null : ''">
					<div class="combat-panel-inner">
						<vue-markdown-it :source="event.content" class="markdown combat-brief" />
					</div>
				</div>
			</article>
		</div>
	</main>
</template>
