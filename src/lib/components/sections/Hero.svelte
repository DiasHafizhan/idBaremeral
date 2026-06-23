<script>
	import Button from '$lib/components/ui/button.svelte';
	import { animate, stagger } from 'motion';
	import { onMount } from 'svelte';

	// Title words for word-by-word animation
	const titleLine1 = ['Murah', 'Seperti', 'VPS'];
	const titleLine2 = ['Kuat', 'Karena'];

	// Element refs
	let bgImageEl = $state(null);
	let wordEls = $state([]);
	let baremetal = $state(null);
	let paragraphEl = $state(null);
	let btn1El = $state(null);
	let btn2El = $state(null);
	let poweredTextEl = $state(null);
	let logoEls = $state([]);

	onMount(() => {
		// 0. Background Image Animation (from opacity 0 to 1)
		if (bgImageEl) {
			bgImageEl.style.opacity = '0';
			animate(
				bgImageEl,
				{ opacity: [0, 1] },
				{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }
			);
		}

		// 1. Word-by-word title animation (from top to bottom)
		const allWordEls = wordEls.filter(Boolean);
		if (baremetal) allWordEls.push(baremetal);

		allWordEls.forEach((el) => {
			if (el) {
				el.style.opacity = '0';
				el.style.transform = 'translateY(-30px)';
			}
		});

		animate(
			allWordEls.filter(Boolean),
			{ opacity: [0, 1], transform: ['translateY(-30px)', 'translateY(0px)'] },
			{ duration: 0.5, delay: stagger(0.12, { start: 1.0 }), ease: [0.22, 1, 0.36, 1] }
		);

		// 2. Paragraph animation (from top to bottom)
		if (paragraphEl) {
			paragraphEl.style.opacity = '0';
			paragraphEl.style.transform = 'translateY(-20px)';
			animate(
				paragraphEl,
				{ opacity: [0, 1], transform: ['translateY(-20px)', 'translateY(0px)'] },
				{ duration: 0.6, delay: 1.8, easing: [0.22, 1, 0.36, 1] }
			);
		}

		// 3. Buttons staggered animation (from top to bottom)
		const btnEls = [btn1El, btn2El].filter(Boolean);
		btnEls.forEach((el) => {
			el.style.opacity = '0';
			el.style.transform = 'translateY(-20px)';
		});
		animate(
			btnEls,
			{ opacity: [0, 1], transform: ['translateY(-20px)', 'translateY(0px)'] },
			{ duration: 0.5, delay: stagger(0.15, { start: 2.1 }), ease: [0.22, 1, 0.36, 1] }
		);

		// 4. Powered by section staggered animation (from top to bottom)
		const poweredEls = [poweredTextEl, ...logoEls].filter(Boolean);
		poweredEls.forEach((el) => {
			el.style.opacity = '0';
			el.style.transform = 'translateY(-20px)';
		});
		animate(
			poweredEls,
			{ opacity: [0, 1], transform: ['translateY(-20px)', 'translateY(0px)'] },
			{ duration: 0.5, delay: stagger(0.12, { start: 2.5 }), ease: [0.22, 1, 0.36, 1] }
		);
	});
</script>

<div class="relative flex min-h-screen w-full items-center overflow-hidden bg-black pt-20">
	<!-- Background Image -->
	<img
		bind:this={bgImageEl}
		src="/hero.png"
		alt="Background"
		class="absolute inset-0 z-0 h-full w-full object-cover object-center"
		style="opacity: 0;"
	/>

	<div class="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:px-8">
		<!-- Left Content -->
		<div class="mt-10 flex flex-col justify-center text-white md:mt-0">
			<!-- Animated Title -->
			<h1 class="mb-4 text-4xl leading-tight font-bold md:text-5xl lg:text-[56px] lg:leading-[1.1]">
				{#each titleLine1 as word, i (i)}
					<span bind:this={wordEls[i]} class="inline-block" style="opacity: 0;">{word}&nbsp;</span>
				{/each}
				<br />
				{#each titleLine2 as word, j (j)}
					<span bind:this={wordEls[titleLine1.length + j]} class="inline-block" style="opacity: 0;"
						>{word}&nbsp;</span
					>
				{/each}
				<span bind:this={baremetal} class="inline-block text-secondary" style="opacity: 0;"
					>Baremetal</span
				>
			</h1>

			<!-- Animated Paragraph -->
			<p
				bind:this={paragraphEl}
				class="mb-8 max-w-xl text-base leading-relaxed text-gray-300 md:text-lg"
				style="opacity: 0;"
			>
				Nikmati performa server fisik dedicated dengan harga yang tetap masuk akal. Cocok untuk
				kebutuhan komputasi berat, deployment aplikasi, private server, hingga workload yang butuh
				resource stabil tanpa berbagi dengan pengguna lain.
			</p>

			<!-- Animated Buttons -->
			<div class="flex flex-col gap-4 pt-2 sm:flex-row">
				<div bind:this={btn1El} style="opacity: 0;">
					<Button
						href="/#paket"
						size="fit"
						class="w-full rounded-lg bg-secondary px-6 py-4.5 text-lg font-medium text-white hover:bg-blue-700 sm:w-auto"
					>
						Lihat Produk
					</Button>
				</div>
				<div bind:this={btn2El} style="opacity: 0;">
					<Button
						href="#"
						size="fit"
						class="w-full rounded-lg border border-white bg-transparent px-6 py-4.5 text-lg font-medium text-white hover:bg-white/10 sm:w-auto"
					>
						Hubungi Kami
					</Button>
				</div>
			</div>

			<!-- Animated Powered By -->
			<div class="mb-10 pt-14">
				<p
					bind:this={poweredTextEl}
					class="mb-6 text-lg font-semibold text-white"
					style="opacity: 0;"
				>
					Powered by
				</p>
				<div class="flex items-center gap-14">
					<img
						bind:this={logoEls[0]}
						src="/logo/Vector (1).svg"
						alt="AMD"
						class="h-5 w-auto object-contain md:h-6"
						style="opacity: 0;"
					/>
					<img
						bind:this={logoEls[1]}
						src="/logo/Vector (2).svg"
						alt="Intel"
						class="h-8 w-auto object-contain md:h-10"
						style="opacity: 0;"
					/>
					<img
						bind:this={logoEls[2]}
						src="/logo/Vector (3).svg"
						alt="NVIDIA"
						class="h-4 w-auto object-contain md:h-5"
						style="opacity: 0;"
					/>
				</div>
			</div>
		</div>

		<!-- Right Content (Empty as CPU is part of the background image) -->
		<div class="hidden lg:block"></div>
	</div>
</div>
