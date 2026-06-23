<script lang="ts">
	import { animate, stagger, inView } from 'motion';
	import { onMount } from 'svelte';

	const featureCards = [
		{
			title: 'Deployment Aplikasi',
			image: '/Rectangle 31 (3).png',
			desc: 'Jalankan aplikasi production dengan resource yang lebih stabil. Cocok untuk backend service, web app, API, dashboard internal, hingga sistem bisnis yang membutuhkan uptime dan performa konsisten.',
			logos: [
				'/os/devicon_laravel.svg',
				'/os/docker.svg',
				'/os/devicon_kubernetes.svg',
				'/os/mdi_nodejs.svg'
			]
		},
		{
			title: 'AI Development',
			image: '/Rectangle 31.png',
			desc: 'Gunakan baremetal untuk eksperimen AI, data processing, model testing, inference ringan hingga menengah, atau environment development yang membutuhkan tenaga komputasi lebih besar dari VPS biasa.',
			logos: [
				'/os/devicon_tensorflow.svg',
				'/os/Frame 1261155010.svg',
				'/os/Frame 1261155011.svg',
				'/os/deepseek.png'
			]
		},
		{
			title: 'Game Server',
			image: '/Rectangle 31 (1).png',
			desc: 'Jalankan game server dengan performa lebih stabil, latency lebih terjaga, dan resource yang tidak mudah terganggu oleh pengguna lain. Ideal untuk komunitas, server private, atau layanan game online.',
			logos: ['/os/minecraft-1 1.svg', '/os/diablo.png', '/os/Object.png', '/os/ark-survival.png']
		},
		{
			title: 'Database & Storage',
			image: '/Rectangle 31 (2).png',
			desc: 'Untuk sistem yang sering membaca dan menulis data, baremetal memberikan resource yang lebih konsisten dibanding environment virtual. Cocok untuk database, log server, backup service, dan aplikasi berbasis data.',
			logos: [
				'/os/devicon_postgresql.svg',
				'/os/devicon_mongodb.svg',
				'/os/devicon_redis.svg',
				'/os/devicon_apachekafka-wordmark.svg'
			]
		},
		{
			title: 'Emulator',
			image: '/emulator-bg.jpg',
			desc: 'Jalankan banyak emulator Android seperti BlueStacks, LDPlayer, atau Nox dengan resource dedicated yang lebih stabil untuk kebutuhan operasional, testing, automation, dan multi-account.',
			logos: ['/emu-1.png', '/emu-2.png', '/emu-3.png', '/emu-4.png']
		}
	];

	let sectionEl = $state<HTMLElement | null>(null);
	let titleEl = $state<HTMLElement | null>(null);
	let cardEls = $state<HTMLElement[]>([]);

	onMount(() => {
		if (!sectionEl) return;

		const allEls = [titleEl, ...cardEls].filter(Boolean) as HTMLElement[];
		allEls.forEach((el) => {
			el.style.opacity = '0';
			el.style.transform = 'translateY(44px)';
		});

		inView(
			sectionEl,
			() => {
				animate(
					allEls as unknown as Element[],
					{ opacity: [0, 1], y: [44, 0] } as unknown as Record<string, unknown>,
					{ duration: 0.65, delay: stagger(0.12), ease: [0.22, 1, 0.36, 1] }
				);
			},
			{ amount: 0.08 }
		);
	});
</script>

<section
	id="fitur"
	bind:this={sectionEl}
	class="w-full bg-[linear-gradient(117deg,#011532_16.55%,#121212_50.4%,#011532_87.37%)] py-16 md:py-20 lg:py-24"
>
	<div class="mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8">
		<h2
			bind:this={titleEl}
			class="mx-auto mb-12 max-w-2xl text-center text-3xl leading-tight font-semibold text-white md:mb-16 md:text-5xl"
			style="opacity: 0;"
		>
			Dari Deployment Sampai Compute-Heavy Workload
		</h2>

		<div class="relative flex flex-col gap-10 md:gap-14 lg:gap-16">
			{#each featureCards as card, index (card.title)}
				<article
					bind:this={cardEls[index]}
					class="group relative min-h-[280px] overflow-hidden rounded-lg bg-[#111111] shadow-[0_28px_80px_rgba(0,0,0,0.25)] md:sticky md:min-h-[320px] lg:min-h-[360px]"
					style="opacity: 0; top: {88 + index * 14}px; z-index: {10 + index};"
				>
					<img
						src={card.image}
						alt={card.title}
						class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
					/>
					<div class="absolute inset-0 bg-black/20"></div>
					<div
						class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-5 pt-28 pb-6 md:px-8 md:pt-36 md:pb-7"
					>
						<div class="mb-4 flex items-center gap-3">
							{#each card.logos as logo (logo)}
								<img
									src={logo}
									alt=""
									class="h-10 w-10 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]"
								/>
							{/each}
						</div>
						<h3 class="text-xl font-semibold text-white md:text-2xl">{card.title}</h3>
						<p class="mt-3 max-w-5xl text-sm leading-relaxed text-white/80 md:text-base">
							{card.desc}
						</p>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
