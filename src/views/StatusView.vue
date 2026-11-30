<template>
	<div id="status" :class="{ animate: animateView }" :style="{ 'animation-delay': animationDelay }"
		class="content-container status-layout">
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
				<vue-markdown-it :source="missionMarkdown" class="markdown assignment-markdown" />
			</div>
		</section>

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
		animate: { type: Boolean, required: true },
		initialSlug: { type: String, required: true },
		missions: { type: Array, required: true },
		events: { type: Array, required: true },
		pilots: { type: Array, required: true },
		clocks: { type: Array, required: true },
		reserves: { type: Array, required: true },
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
	created() {
		this.setAnimate();
		this.setClockAnimateDelay();
	},
	beforeUpdate() {
		this.selectMission(this.missionSlug);
	},
	mounted() {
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
/* 1. PHÁ VỠ GIỚI HẠN THẺ CHA - ÉP PHỦ KÍN MÀN HÌNH */
#status.status-layout {
	position: fixed !important;
	top: 95px !important;     /* Bằng chiều cao Header */
	left: 90px !important;    /* Bằng chiều rộng Sidebar */
	right: 0 !important;
	bottom: 0 !important;
	width: auto !important;
	height: auto !important;
	padding: 30px 40px !important;
	margin: 0 !important;
	box-sizing: border-box !important;
	z-index: 1000 !important;
	
	/* Dùng Grid chia 3 cột: Trái (350px) - Giữa (Tự động) - Phải (350px) */
	display: grid !important;
	grid-template-columns: 350px 1fr 350px !important;
	gap: 30px !important;
	background: transparent !important;
	overflow: hidden !important;
}

/* 2. RESET TOÀN BỘ CÁC KHỐI CON (Xóa bỏ width/height cứng từ _base.css) */
#status .section-container {
	margin: 0 !important;
	width: 100% !important;
	max-width: none !important;
	height: 100% !important;
	max-height: none !important;
	display: flex !important;
	flex-direction: column !important;
}

/* 3. CĂN CHỈNH NỘI DUNG BÊN TRONG CÁC KHỐI */
#status .section-content-container {
	flex: 1 !important;
	height: auto !important;
	display: flex !important;
	flex-direction: column !important;
	overflow: hidden !important;
}

/* Ép các list-container bên trong cuộn thay vì phình to */
#status .mission-list-container,
#status .reserves-list-container,
#status .clocks-list-container,
#status .markdown {
	flex: 1 !important;
	height: auto !important;
	max-height: none !important;
	overflow-y: auto !important;
}

/* Xóa margin thừa của markdown */
#status .markdown {
	margin: 0 !important;
	padding: 1.5em !important;
	border-bottom: none !important;
}

/* 4. XỬ LÝ RIÊNG CHO CỘT BÊN PHẢI (Reserves & Clocks) */
#status .side-panels-wrapper {
	display: flex !important;
	flex-direction: column !important;
	gap: 30px !important;
	height: 100% !important;
	width: 100% !important;
}

#status .side-panels-wrapper .section-container {
	flex: 1 !important; /* Chia đều chiều cao trên dưới */
	height: auto !important;
}

/* Responsive: Nếu màn hình nhỏ quá thì tự động chuyển thành 1 cột dọc */
@media (max-width: 1200px) {
	#status.status-layout {
		grid-template-columns: 1fr !important;
		overflow-y: auto !important;
	}
	#status .section-container {
		height: 500px !important; /* Trả lại chiều cao cố định cho dễ xem */
	}
}
</style>
