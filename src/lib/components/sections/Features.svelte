<script lang="ts">
	import Button from '../ui/button.svelte';
	import { animate, stagger, inView } from 'motion';
	import { onMount } from 'svelte';

	let sectionEl = $state<HTMLElement | null>(null);
	let mainCardEl = $state<HTMLElement | null>(null);
	let featureEls = $state<HTMLElement[]>([]);

	onMount(() => {
		if (!sectionEl) return;

		const allEls = [mainCardEl, ...featureEls].filter(Boolean) as HTMLElement[];
		allEls.forEach((el) => {
			el.style.opacity = '0';
			el.style.transform = 'translateY(50px)';
		});

		inView(
			sectionEl,
			() => {
				animate(
					allEls as unknown as Element[],
					{ opacity: [0, 1], y: [50, 0] } as unknown as Record<string, unknown>,
					{ duration: 0.6, delay: stagger(0.12), ease: [0.22, 1, 0.36, 1] }
				);
			},
			{ amount: 0.1 }
		);
	});
</script>

<section
	id="fitur"
	bind:this={sectionEl}
	class="relative w-full overflow-hidden bg-white py-16 lg:pt-16"
>
	<!-- Background Image -->
	<div class="absolute inset-0 z-0">
		<img
			src="/bacground.png"
			alt="Network lines background"
			class="h-full w-full object-cover opacity-80"
		/>
	</div>

	<div class="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
			<!-- Left Main Card -->
			<div
				bind:this={mainCardEl}
				class="relative flex min-h-[640px] flex-col justify-end overflow-hidden rounded-[24px] bg-black lg:col-span-1"
				style="opacity: 0;"
			>
				<!-- Card Image -->
				<div class="absolute inset-0 z-0">
					<img src="/card.png" alt="Light trails" class="h-full w-full object-cover" />
					<!-- Gradient overlay for text readability -->
					<div class="absolute inset-0 bg-linear-to-t from-black via-black/80 to-transparent"></div>
				</div>

				<!-- Card Content -->
				<div class="relative z-10 flex h-full flex-col justify-end p-6">
					<h3 class="mb-8 text-2xl leading-tight font-semibold text-white md:text-5xl lg:text-4xl">
						Dari Deployment<br />
						Sampai Heavy<br />
						Workload
					</h3>
					<Button
						class="w-full rounded-full bg-white px-3.5 py-3 text-[15px] font-semibold text-primary transition-colors hover:bg-gray-100"
					>
						Lihat Daftar Paket
					</Button>
				</div>
			</div>

			<!-- Right Grid Features -->
			<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-2 lg:gap-8">
				<!-- Feature 1 -->
				<div
					bind:this={featureEls[0]}
					class="rounded-xl border border-white/50 bg-white/70 px-6 py-4 shadow-[0_8px_30px_rgb(0,0,0,0.02)] backdrop-blur-md"
					style="opacity: 0;"
				>
					<h4 class="mb-4 text-2xl font-semibold text-primary">Full Baremetal</h4>
					<p class="text-sm leading-relaxed font-normal text-primary">
						Gunakan server fisik dedicated tanpa berbagi resource dengan pengguna lain. CPU, RAM,
						storage, dan network tersedia untuk kebutuhan Anda sendiri, sehingga performa lebih
						konsisten saat workload meningkat.
					</p>
				</div>

				<!-- Feature 2 -->
				<div
					bind:this={featureEls[1]}
					class="rounded-xl border border-white/50 bg-white/70 px-6 py-4 shadow-[0_8px_30px_rgb(0,0,0,0.02)] backdrop-blur-md"
					style="opacity: 0;"
				>
					<h4 class="mb-4 text-2xl font-semibold text-primary">Anti DDoS</h4>
					<p class="text-sm leading-relaxed font-normal text-primary">
						Lindungi layanan Anda dari gangguan traffic mencurigakan. Dengan proteksi Anti DDoS,
						server tetap lebih aman dan siap menghadapi potensi serangan yang dapat mengganggu
						uptime layanan.
					</p>
				</div>

				<!-- Feature 3 -->
				<div
					bind:this={featureEls[2]}
					class="rounded-xl border border-white/50 bg-white/70 px-6 py-4 shadow-[0_8px_30px_rgb(0,0,0,0.02)] backdrop-blur-md"
					style="opacity: 0;"
				>
					<h4 class="mb-4 text-2xl font-semibold text-primary">Fast Provisioning</h4>
					<p class="text-sm leading-relaxed font-normal text-primary">
						Tidak perlu menunggu lama untuk mulai menggunakan server. Proses provisioning dibuat
						lebih cepat agar Anda bisa langsung deploy aplikasi, setup environment, atau menjalankan
						service sesuai kebutuhan.
					</p>
				</div>

				<!-- Feature 4 -->
				<div
					bind:this={featureEls[3]}
					class="rounded-xl border border-white/50 bg-white/70 px-6 py-4 shadow-[0_8px_30px_rgb(0,0,0,0.02)] backdrop-blur-md"
					style="opacity: 0;"
				>
					<h4 class="mb-4 text-2xl font-semibold text-primary">Reliable Storage</h4>
					<p class="text-sm leading-relaxed font-normal text-primary">
						Dukungan penyimpanan yang stabil untuk menjalankan sistem, menyimpan data, dan menjaga
						performa aplikasi tetap optimal. Cocok untuk workload yang membutuhkan akses data cepat
						dan konsisten.
					</p>
				</div>
			</div>
		</div>
	</div>
</section>
