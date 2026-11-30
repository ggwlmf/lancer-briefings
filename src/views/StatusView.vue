<template>
	<div id="status" :class="{ animate: animateView }" :style="{ 'animation-delay': animationDelay }"
		class="content-container">
		<section id="missions" class="section-container" :style="{ 'animation-delay': animationDelay }">
			<div class="section-header clipped-medium-backward">
				<img src="/icons/campaign.svg" />
				<h1>Mission Log</h1>
			</div>
			<div class="section-content-container">
				<div class="mission-list-container">
					<Mission v-for="item in missions" :key="item.slug" :mission="item" :selected="missionSlug"
						@click="selectMission(item.slug)" />
				</div>
			</div>
		</section>
		
		<section id="assignment" class="section-container" :style="{ 'animation-delay': animationDelay }">
			<div class="section-header clipped-medium-backward">
				<img src="/icons/deployable.svg" />
				<h1>Current Assignment</h1>
			</div>
			<div class="section-content-container">
				<vue-markdown-it :source="missionMarkdown" class="markdown" />
			</div>
		</section>

		<!-- Đã thêm class cho div bọc ngoài để dễ CSS -->
		<div class="side-panels-wrapper">
			<section id="reserves" class="section-container" :style="{ 'animation-delay': animationDelay }">
				<div class="section-header clipped-medium-backward">
					<img src="/icons/squad.svg" />
					<h1>Reserves</h1>
				</div>
				<div class="section-content-container">
					<div class="reserves-list-container">
						<Reserve v-for="item in reserves" :key="item.name" :reserve="item" :pilots="pilots" />
					</div>
				</div>
			</section>
			<section id="clocks" class="section-container" :style="{ 'animation-delay': animationDelay }">
				<div class="section-header clipped-medium-backward">
					<img src="/icons/protocol.svg" />
					<h1>Clocks</h1>
				</div>
				<div class="section-content-container">
					<div class="clocks-list-container">
						<Clock v-for="item in clocks" :key="item.name" :clock="item" :animate="animate"
							:animation-delay="clockAnimationDelay" />
					</div>
				</div>
			</section>
		</div>
	</div>
</template>

<script>
import { VueMarkdownIt } from '@f3ve/vue-markdown-it';
import Mission from "@/components/Mission.vue";
import Event from "@/components/Event.vue";
import Clock from "@/components/Clock.vue";
import Reserve from "@/components/Reserve.vue";

export default {
	components: {
		VueMarkdownIt,
		Mission,
		Event,
		Clock,
		Reserve,
	},
	props: {
		animate: {
			type: Boolean,
			required: true,
		},
		initialSlug: {
			type: String,
			required: true,
		},
		missions: {
			type: Array,
			required: true,
		},
		events: {
			type: Array,
			required: true,
		},
		pilots: {
			type: Array,
			required: true,
		},
		clocks: {
			type: Array,
			required: true,
		},
		reserves: {
			type: Array,
			required: true,
		},
	},
	data() {
		return {
			missionSlug: this.initialSlug,
			animateView: this.animate,
			animationDelay: "1.75s",
			clockAnimationDelay: "2500",
			missionMarkdown: "",
		};
	},
	computed: {},
	created() {
		this.setAnimate();
		this.setClockAnimateDelay();
	},
	beforeUpdate() {
		// initial set
		this.selectMission(this.missionSlug);
	},
	mounted() {
		// need to set on re-mount
		if (this.missions.length > 0) {
			this.selectMission(this.missions[0].slug);
		}
	},
	methods: {
		selectMission(slug) {
			this.missionSlug = slug;
			let m = this.missions.find(x => x.slug === this.missionSlug);
			this.missionMarkdown = m.content;
		},
		setAnimate() {
			if (this.animate) {
				this.animateView = true;
			}
			let statusAnimated = window.sessionStorage.getItem("statusAnimated");
			if (statusAnimated) {
				this.animationDelay = "0s";
			}
			if (statusAnimated === null) {
				window.sessionStorage.setItem("statusAnimated", true);
			}
		},
		setClockAnimateDelay() {
			let delayToFloat = parseFloat(this.animationDelay.replace("s", ""));
			let finalClockDelay = delayToFloat * 600 + 600;
			this.clockAnimationDelay = finalClockDelay.toString();
		},
	},
};
</script>

<style scoped>
/* Ép toàn bộ khung Status phủ kín màn hình */
.content-container {
	position: fixed;
	top: 95px;     /* Bằng chiều cao Header */
	left: 90px;    /* Bằng chiều rộng Sidebar */
	right: 0;
	bottom: 0;
	padding: 30px 40px; /* Khoảng đệm viền ngoài */
	box-sizing: border-box;
	
	display: flex;
	flex-direction: row; /* Xếp các cột ngang hàng */
	gap: 30px;           /* Khoảng cách giữa các cột */
	
	overflow: auto;      /* Cho phép cuộn nếu màn hình quá nhỏ */
	z-index: 100;
}

/* Xóa margin mặc định từ _base.css để các khối thẳng hàng */
.content-container .section-container {
	margin: 0 !important; 
}

/* Cột bên phải (Reserves & Clocks) xếp dọc */
.side-panels-wrapper {
	display: flex;
	flex-direction: column;
	gap: 30px;
	height: 100%;
}

/* Tự động co giãn chiều cao cho các box để lấp đầy màn hình */
.content-container section#missions,
.content-container section#assignment {
	height: calc(100vh - 155px); /* Trừ đi phần Header + Padding */
	max-height: 714px;           /* Giới hạn chiều cao tối đa giống thiết kế gốc */
}

.content-container section#reserves,
.content-container section#clocks {
	flex: 1; /* Tự động chia đều không gian còn lại theo chiều dọc */
	max-height: 342px;
}
</style>
