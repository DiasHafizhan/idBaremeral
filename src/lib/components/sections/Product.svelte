<script lang="ts">
	import Button from '$lib/components/ui/button.svelte';
	import { ShoppingCartIcon } from 'phosphor-svelte';
	import * as Tabs from '$lib/components/ui/tabs';
	import { animate, stagger, inView } from 'motion';
	import { onMount } from 'svelte';

	const tabs = [
		{
			name: 'Intel Core',
			icon: '/os/os_intel.png',
			baseClass: 'border-five bg-white',
			activeClass: 'text-slate-800 shadow-blue',
			inactiveClass: 'text-gray-500 hover:bg-gray-50'
		},
		{
			name: 'AMD Ryzen',
			icon: '/os/os_ryzen.png',
			baseClass: 'border-four bg-white',
			activeClass: 'text-gray-600 shadow-orange',
			inactiveClass: 'text-gray-500 hover:bg-gray-50'
		},
		{
			name: 'Apple Silicon',
			icon: null,
			baseClass: 'border-primary bg-white',
			activeClass: 'text-gray-600 shadow-black',
			inactiveClass: 'text-gray-500 hover:bg-gray-50'
		},
		{
			name: 'VGA NVIDIA',
			icon: '/os/os_vga.png',
			baseClass: 'border-third bg-white',
			activeClass: 'text-[#4A7200] shadow-green',
			inactiveClass: 'text-gray-500 hover:bg-gray-50'
		},
		{
			name: 'Intel Xeon DDR4',
			icon: '/os/os_xeon.png',
			baseClass: 'border-transparent',
			activeClass: '',
			inactiveClass: 'bg-neutral-300/20 text-gray-500 opacity-80'
		}
	];

	const products = [
		{
			category: 'Intel Core',
			id: 'idbr-1',
			cpuName: 'Intel i7 8700',
			cpuSpec: '12 Vcpu @4.6Ghz',
			ram: '32 GB',
			storage: '256 GB',
			hdd: '32 GB',
			price: 'Rp.385.000'
		},
		{
			category: 'Intel Core',
			id: 'idbr-2',
			cpuName: 'Intel i7 8700',
			cpuSpec: '12 Vcpu @4.6Ghz',
			ram: '32 GB',
			storage: '512 GB',
			hdd: '32 GB',
			price: 'Rp.512.000'
		},
		{
			category: 'AMD Ryzen',
			id: 'idbr-3',
			cpuName: 'AMD Ryzen 9',
			cpuSpec: '12 Vcpu @4.6Ghz',
			ram: '32 GB',
			storage: '128 GB',
			hdd: '32 GB',
			price: 'Rp.400.000'
		},
		{
			category: 'Apple Silicon',
			id: 'idbr-4',
			cpuName: 'Apple M2 Ultra',
			cpuSpec: '24 Core',
			ram: '64 GB',
			storage: '256 GB',
			hdd: 'N/A',
			price: 'Rp.700.000'
		},
		{
			category: 'VGA NVIDIA',
			id: 'idbr-5',
			cpuName: 'Intel + RTX 3090',
			cpuSpec: '12 Vcpu @4.6Ghz',
			ram: '32 GB',
			storage: '512 GB',
			hdd: '32 GB',
			price: 'Rp.485.000'
		}
	];

	let activeTab = $state('Intel Core');

	let sectionEl = $state<HTMLElement | null>(null);
	let headingEl = $state<HTMLElement | null>(null);
	let tabsEl = $state<HTMLElement | null>(null);
	let contentEl = $state<HTMLElement | null>(null);

	onMount(() => {
		if (!sectionEl) return;

		const els = [headingEl, tabsEl, contentEl].filter(Boolean) as HTMLElement[];
		els.forEach((el) => {
			el.style.opacity = '0';
			el.style.transform = 'translateY(40px)';
		});

		inView(
			sectionEl,
			() => {
				animate(
					els as unknown as Element[],
					{ opacity: [0, 1], y: [40, 0] } as unknown as Record<string, unknown>,
					{ duration: 0.6, delay: stagger(0.2), ease: [0.22, 1, 0.36, 1] }
				);
			},
			{ amount: 0.1 }
		);
	});
</script>

<section
	id="paket"
	bind:this={sectionEl}
	class="mx-auto w-full max-w-7xl bg-white px-6 py-14 lg:px-10"
>
	<div
		bind:this={headingEl}
		class="mb-8 flex flex-col items-center text-center"
		style="opacity: 0;"
	>
		<h2 class="mb-6 text-3xl leading-tight font-bold text-primary md:text-5xl">
			Performa Dedicated<br />Harga Tetap Bersahabat
		</h2>
		<p class="text-base font-normal text-primary md:text-lg">
			Nikmati performa server fisik dedicated dengan harga yang tetap masuk akal. Cocok untuk
			kebutuhan komputasi berat, deployment aplikasi, private server, hingga workload yang butuh
			resource stabil tanpa berbagi dengan pengguna lain.
		</p>
	</div>

	<!-- Tabs -->
	<Tabs.Root bind:value={activeTab} class="w-full">
		<div bind:this={tabsEl} style="opacity: 0;">
			<Tabs.List
				class="mb-0 flex w-full [scrollbar-width:none] flex-nowrap items-center justify-start gap-3 overflow-x-auto overflow-y-hidden bg-transparent px-4 pt-10 pb-12 [-ms-overflow-style:none] lg:mb-12 lg:flex-wrap lg:justify-center lg:gap-4 lg:overflow-visible lg:p-0 [&::-webkit-scrollbar]:hidden"
			>
				{#each tabs as tab (tab.name)}
					<Tabs.Trigger
						value={tab.name}
						disabled={tab.name === 'Intel Xeon DDR4'}
						class={`flex shrink-0 cursor-pointer items-center gap-3 rounded-full border-[1.5px] px-5 py-6 text-base font-normal transition-all ${tab.baseClass} ${activeTab === tab.name ? tab.activeClass : tab.inactiveClass}`}
					>
						{#if tab.icon}
							<img src={tab.icon} alt={tab.name} class="h-[22px] w-auto object-contain" />
						{:else if tab.name === 'Apple Silicon'}
							<svg
								class="h-[22px] w-auto"
								viewBox="0 0 384 512"
								fill="currentColor"
								xmlns="http://www.w3.org/2000/svg"
								><path
									d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"
								/></svg
							>
						{/if}
						{tab.name}
					</Tabs.Trigger>
				{/each}
			</Tabs.List>
		</div>

		<div bind:this={contentEl} style="opacity: 0;">
			{#each tabs as tab (tab.name)}
				<Tabs.Content value={tab.name} class="mt-0 outline-none">
					<!-- Desktop Table -->
					<div class="hidden overflow-x-auto lg:block">
						<table class="w-full border-collapse text-left">
							<thead>
								<tr class="bg-gray-50 text-sm font-semibold text-gray-600">
									<th class="rounded-l-lg px-6 py-5 text-center">Paket</th>
									<th class="px-6 py-5 text-center">CPU</th>
									<th class="px-6 py-5 text-center">RAM</th>
									<th class="px-6 py-5 text-center">Storage</th>
									<th class="px-6 py-5 text-center">Pilihan OS</th>
									<th class="px-6 py-5 text-center">Harga</th>
									<th class="rounded-r-lg px-6 py-5"></th>
								</tr>
							</thead>
							<tbody class="divide-y divide-gray-100">
								{#each products.filter((p) => p.category === tab.name) as product (product.id)}
									<tr class="transition-colors hover:bg-gray-50">
										<td class="px-6 py-6">
											<div class="flex items-center gap-4">
												<div class="flex h-10 w-10 items-center justify-center rounded-lg p-2">
													<img
														src="/os/os_intel.png"
														alt="Intel"
														class="h-full w-full object-contain"
													/>
												</div>
												<span class="text-xs font-medium text-gray-600">{product.id}</span>
											</div>
										</td>
										<td class="px-6 py-6">
											<div class="text-gray-900">{product.cpuName}</div>
											<div class="text-sm text-gray-500">{product.cpuSpec}</div>
										</td>
										<td class="font- px-6 py-6 text-center text-sm text-gray-600">{product.ram}</td>
										<td class="font- px-6 py-6 text-center text-sm text-gray-600"
											>{product.storage}</td
										>
										<td class="px-6 py-6">
											<div class="flex items-center justify-center gap-2">
												<div
													class="flex h-6 w-6 items-center justify-center rounded-full text-[10px] text-white"
												>
													<img src="/os/os_debian.svg" alt="" />
												</div>
												<div
													class="flex h-6 w-6 items-center justify-center text-[10px] text-white"
												>
													<img src="/os/os_ubuntu.svg" alt="" />
												</div>
												<div
													class="flex h-6 w-6 items-center justify-center rounded-full text-[10px] text-white"
												>
													<img src="/os/os_windows.svg" alt="" />
												</div>
												<div
													class="flex h-6 w-6 items-center justify-center text-[10px] font-bold text-white"
												>
													<img src="/os/os_proxmox.svg" alt="" />
												</div>
											</div>
										</td>
										<td class="px-6 py-6 text-center text-secondary">{product.price}</td>
										<td class="px-6 py-6 text-right">
											<Button
												size="fit"
												iconLeft={ShoppingCartIcon}
												class="font- flex items-center gap-2 rounded-lg bg-secondary px-6 py-2.5 text-white hover:bg-blue-700"
											>
												Order
											</Button>
										</td>
									</tr>
								{:else}
									<tr>
										<td colspan="7" class="py-12 text-center text-gray-500">
											Tidak ada paket tersedia untuk kategori ini.
										</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>

					<!-- Mobile & Tablet Cards -->
					<div class="flex flex-col gap-6 lg:hidden">
						{#each products.filter((p) => p.category === tab.name) as product (product.id)}
							<div class="bg-white px-4 py-3">
								<!-- Header -->
								<div class="mb-4 flex items-center gap-3">
									<div class="flex h-8 w-8 items-center justify-center rounded">
										<img src="/os/os_intel.png" alt="Intel" class="h-full w-full object-contain" />
									</div>
									<span class="font-medium text-gray-500">{product.id}</span>
								</div>

								<!-- Price -->
								<div class="mb-4 flex items-baseline">
									<span class="text-2xl font-bold text-gray-900"
										>{product.price.replace('.', '')}</span
									>
									<span class="font-medium text-[#959595]">/bulan</span>
								</div>

								<!-- Specs -->
								<div class="textprimary mb-3 text-xs font-normal">Spesification</div>

								<div class="mb-3 grid grid-cols-2 gap-x-4 gap-y-3">
									<div class="flex gap-3">
										<div class="mb-1 text-xs font-normal text-primary uppercase">CORE</div>
										<div class="text-xs font-bold text-primary">
											{product.cpuSpec.toUpperCase()}
										</div>
									</div>
									<div class="flex gap-3">
										<div class="mb-1 text-xs font-normal text-primary uppercase">RAM</div>
										<div class="text-xs font-bold text-primary">{product.ram}</div>
									</div>
									<div class="flex gap-3">
										<div class="mb-1 text-xs font-normal text-primary uppercase">NVMe</div>
										<div class="text-xs font-bold text-primary">
											{product.cpuSpec.toUpperCase()}
										</div>
									</div>
									<div class="flex gap-3">
										<div class="mb-1 text-xs font-normal text-primary uppercase">SAS HDD</div>
										<div class="text-xs font-bold text-primary">{product.hdd}</div>
									</div>
								</div>

								<!-- OS -->
								<div class="mb-5 flex items-center gap-3">
									<div class="text-xs font-medium text-gray-500">Pilihan OS</div>
									<div class="flex items-center gap-3">
										<!-- Placeholder OS Logos based on colors from the image -->
										<div
											class="flex h-6 w-6 items-center justify-center rounded-full text-[10px] text-white"
										>
											<img src="/os/os_debian.svg" alt="" />
										</div>
										<div class="flex h-6 w-6 items-center justify-center text-[10px] text-white">
											<img src="/os/os_ubuntu.svg" alt="" />
										</div>
										<div
											class="flex h-6 w-6 items-center justify-center rounded-full text-[10px] text-white"
										>
											<img src="/os/os_windows.svg" alt="" />
										</div>
										<div
											class="flex h-6 w-6 items-center justify-center text-[10px] font-bold text-white"
										>
											<img src="/os/os_proxmox.svg" alt="" />
										</div>
									</div>
								</div>

								<!-- Order Button -->
								<Button
									size="full"
									class="flex items-center justify-center gap-2 rounded-lg bg-secondary py-3.5 font-semibold text-white hover:bg-blue-700"
								>
									<ShoppingCartIcon class="h-5 w-5" /> Order
								</Button>
							</div>
						{:else}
							<div
								class="rounded-2xl border-2 border-dashed border-gray-200 py-12 text-center text-gray-500"
							>
								Tidak ada paket tersedia untuk kategori ini.
							</div>
						{/each}
					</div>
				</Tabs.Content>
			{/each}
		</div>
	</Tabs.Root>
</section>
