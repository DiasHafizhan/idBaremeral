<script lang="ts">
	import { RocketLaunch, Sparkle, GameController, Database } from 'phosphor-svelte';

	const solutions = [
		{
			title: 'Deployment Aplikasi',
			image: '/Rectangle 31 (3).png',
			icon: RocketLaunch,
			desc: 'Jalankan aplikasi production dengan resource yang lebih stabil. Cocok untuk backend service, web app, API, dashboard internal, hingga sistem bisnis yang membutuhkan uptime dan performa konsisten.',
			reverse: false,
			logos: [
				'/os/devicon_laravel.svg',
				'/logo/Vector (1).svg',
				'/os/devicon_kubernetes.svg',
				'/os/mdi_nodejs.svg'
			]
		},
		{
			title: 'AI Development',
			image: '/Rectangle 31.png',
			icon: Sparkle,
			desc: 'Gunakan baremetal untuk eksperimen AI, data processing, model testing, inference ringan hingga menengah, atau environment development yang membutuhkan tenaga komputasi lebih besar dari VPS biasa.',
			reverse: true,
			logos: [
				'/os/devicon_tensorflow.svg',
				'/os/Frame 1261155010.svg',
				'/os/Frame 1261155011.svg',
				'/logo/Vector (2).svg'
			]
		},
		{
			title: 'Game Server',
			image: '/Rectangle 31 (1).png',
			icon: GameController,
			desc: 'Jalankan game server dengan performa lebih stabil, latency lebih terjaga, dan resource yang tidak mudah terganggu oleh pengguna lain. Ideal untuk komunitas, server private, atau layanan game online.',
			reverse: false,
			logos: [
				'/os/minecraft-1 1.svg',
				'/logo/Vector (3).svg',
				'/os/Object.png',
				'/os/Vector (4).svg'
			]
		},
		{
			title: 'Database & Storage',
			image: '/Rectangle 31 (2).png',
			icon: Database,
			desc: 'Untuk sistem yang sering membaca dan menulis data, baremetal memberikan resource yang lebih konsisten dibanding environment virtual. Cocok untuk database, log server, backup service, dan aplikasi berbasis data.',
			reverse: true,
			logos: [
				'/os/devicon_postgresql.svg',
				'/os/devicon_mongodb.svg',
				'/os/devicon_redis.svg',
				'/os/devicon_apachekafka-wordmark.svg'
			]
		}
	];
</script>

<style>
	.info-box {
		position: relative;
		background: #1a1a1a;
		overflow: hidden;
	}
	.info-box::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(to bottom, #282828 55%, #154685 100%);
		opacity: 0;
		transition: opacity 0.6s ease;
		z-index: 0;
		border-radius: inherit;
	}
	.info-box:hover::after {
		opacity: 1;
	}
	.info-box > :global(*) {
		position: relative;
		z-index: 1;
	}
</style>

<section id="rekomendasi" class="w-full bg-[#0B1121] py-8 lg:pt-16 lg:pb-14">
	<div class="container mx-auto px-4 sm:px-6 lg:px-8">
		<!-- Section Title -->
		<h2
			class="mb-12 text-3xl leading-tight font-semibold text-white md:text-4xl lg:mb-16 lg:text-4xl"
		>
			Dari Deployment Sampai Compute-Heavy Workload
		</h2>

		<!-- Stacked Cards Container -->
		<div class="relative flex flex-col gap-8 md:gap-12">
			{#each solutions as item, i (item.title)}
				<!-- Static on mobile, sticky stacking on tablet/desktop -->
				<div
					class="rounded-[28px] bg-primary shadow-2xl shadow-black/30 md:sticky"
					style="top: {80 + i * 12}px; z-index: {10 + i};"
				>
					<div
						class="flex flex-col gap-6 p-6 lg:flex-row lg:gap-8 lg:p-8 {item.reverse
							? 'lg:flex-row-reverse'
							: ''}"
					>
						<!-- Left Info Box -->
						<div
							class="info-box flex w-full shrink-0 flex-col items-center justify-start rounded-[24px] p-6 lg:w-[320px]"
						>
							<h4 class="mb-14 w-full text-center text-2xl font-semibold text-white">
								{item.title}
							</h4>
							<div class="grid grid-cols-2 gap-5 pb-4">
								{#each item.logos as logo (logo)}
									<div
										class="flex h-[92px] w-[92px] items-center justify-center rounded-[20px] border border-white/10 bg-white/5 transition-colors hover:bg-white/10"
									>
										<img
											src={logo}
											alt="Tool Logo"
											class="max-h-12 max-w-12 object-contain drop-shadow-sm"
										/>
									</div>
								{/each}
							</div>
						</div>

						<!-- Right Image Box -->
						<div
							class="relative min-h-[350px] flex-1 overflow-hidden rounded-xl lg:min-h-[400px]"
						>
							<img
								src={item.image}
								alt={item.title}
								class="h-[550px] w-full object-cover md:h-full"
							/>

							<!-- Gradient overlay & Text block -->
							<div
								class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1121] via-[#0B1121]/80 to-transparent p-6 pt-32 md:p-8 md:pt-40"
							>
								<p class="text-base leading-relaxed text-gray-200">
									{item.desc}
								</p>
							</div>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
