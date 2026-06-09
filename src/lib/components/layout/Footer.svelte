<script lang="ts">
	import { FacebookLogo, InstagramLogo, MapPin, Phone, EnvelopeSimple } from 'phosphor-svelte';
	import Button from '../ui/button.svelte';
	import { animate, stagger, inView } from 'motion';
	import { onMount } from 'svelte';

	let ctaEl = $state<HTMLElement | null>(null);
	let headingEl = $state<HTMLElement | null>(null);
	let descEl = $state<HTMLElement | null>(null);
	let btnsEl = $state<HTMLElement | null>(null);
	let footerLinksEl = $state<HTMLElement | null>(null);

	onMount(() => {
		// CTA animation
		if (ctaEl) {
			const ctaEls = [headingEl, descEl, btnsEl].filter(Boolean) as HTMLElement[];
			ctaEls.forEach((el) => {
				el.style.opacity = '0';
				el.style.transform = 'translateY(40px)';
			});

			inView(
				ctaEl,
				() => {
					animate(
						ctaEls as unknown as Element[],
						{ opacity: [0, 1], y: [40, 0] } as unknown as Record<string, unknown>,
						{ duration: 0.6, delay: stagger(0.15), ease: [0.22, 1, 0.36, 1] }
					);
				},
				{ amount: 0.2 }
			);
		}

		// Footer links animation
		if (footerLinksEl) {
			footerLinksEl.style.opacity = '0';
			footerLinksEl.style.transform = 'translateY(40px)';

			inView(
				footerLinksEl,
				() => {
					animate(
						footerLinksEl as unknown as Element,
						{ opacity: [0, 1], y: [40, 0] } as unknown as Record<string, unknown>,
						{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }
					);
				},
				{ amount: 0.2 }
			);
		}
	});
</script>

<footer
	id="hubungi-kami"
	class="relative w-full overflow-hidden bg-linear-to-b from-white via-blue-50/80 to-secondary/70 pt-16 pb-14"
>
	<!-- CTA Area -->
	<div bind:this={ctaEl} class="container mx-auto mb-24 max-w-4xl px-4 text-center">
		<h2
			bind:this={headingEl}
			class="mb-4 text-3xl font-semibold text-gray-900 md:text-5xl"
			style="opacity: 0;"
		>
			Siap Naik Level dari VPS ke Baremetal?
		</h2>
		<p
			bind:this={descEl}
			class="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-primary"
			style="opacity: 0;"
		>
			Dapatkan performa server fisik dedicated dengan harga yang tetap ramah untuk kebutuhan bisnis,
			development, dan workload teknis Anda.
		</p>
		<div
			bind:this={btnsEl}
			class="flex flex-col justify-center gap-4 sm:flex-row"
			style="opacity: 0;"
		>
			<Button
				href="/#paket"
				class="w-full rounded-lg bg-secondary px-6 py-4 font-medium text-white transition-colors hover:bg-blue-600 lg:w-fit"
			>
				Lihat Produk
			</Button>
			<Button
				class="w-full rounded-lg border border-primary bg-transparent px-6 py-4 font-medium text-primary lg:w-fit"
			>
				Hubungi Kami
			</Button>
		</div>
	</div>

	<!-- Footer Links Area -->
	<div class="container mx-auto max-w-7xl px-4 py-12 lg:px-12">
		<div
			bind:this={footerLinksEl}
			class="flex flex-col gap-12 rounded-xl bg-white/30 p-12 lg:flex-row lg:justify-between"
			style="opacity: 0;"
		>
			<!-- Left Col (Logo & About) -->
			<div class="flex max-w-[400px] flex-col">
				<div class="mb-4 flex items-center gap-2">
					<img
						src="/logo/Vector.svg"
						alt=""
						class="h-[48px] w-[48px] object-contain drop-shadow-sm invert"
					/>
					<span class="text-xl font-semibold text-primary">idbaremetal</span>
				</div>
				<p class="mb-6 text-[13px] leading-relaxed text-gray-700">
					Dapatkan performa server fisik dedicated dengan harga yang tetap ramah untuk kebutuhan
					bisnis, development, dan workload teknis Anda.
				</p>
				<div class="mt-2 flex items-center gap-5">
					<a href="#" class="text-gray-800 transition-colors hover:text-black">
						<FacebookLogo class="h-6 w-6" />
					</a>
					<a href="#" class="text-gray-800 transition-colors hover:text-black">
						<InstagramLogo class="h-6 w-6" />
					</a>
				</div>
			</div>

			<!-- Right Col (Menu Utama & Hubungi Kami) -->
			<div class="flex flex-col gap-12 sm:flex-row sm:gap-16 lg:gap-24">
				<!-- Middle Col (Menu Utama) -->
				<div class="flex flex-col gap-4">
					<h4 class="text-sm font-semibold text-primary">Menu Utama</h4>
					<ul class="flex flex-col gap-4 text-sm text-gray-700">
						<li><a href="#" class="transition-colors hover:text-black">Paket</a></li>
						<li><a href="#" class="transition-colors hover:text-black">Fitur</a></li>
						<li><a href="#" class="transition-colors hover:text-black">Rekomendasi</a></li>
					</ul>
				</div>

				<!-- Right Col (Hubungi Kami) -->
				<div class="flex flex-col gap-4">
					<h4 class="text-sm font-semibold text-black">Hubungi Kami</h4>
					<ul class="flex flex-col gap-4 text-xs text-gray-700">
						<li class="flex items-start gap-4">
							<MapPin class="mt-0.5 h-5 w-5 shrink-0 text-gray-800" />
							<span class="leading-relaxed">
								QP Office, Grand Slipi Tower<br />Lantai 5 Unit 1.1, Jalan<br />S.Parman Kav 22-24,<br
								/>Palmerah, Jakarta Barat
							</span>
						</li>
						<li class="flex items-center gap-4">
							<Phone class="h-5 w-5 shrink-0 text-gray-800" />
							<span>+62 8888 299 922</span>
						</li>
						<li class="flex items-center gap-4">
							<EnvelopeSimple class="h-5 w-5 shrink-0 text-gray-800" />
							<span>info@idbaremetal.com</span>
						</li>
					</ul>
				</div>
			</div>
		</div>
	</div>
</footer>
