<script lang="ts">
	import Button from '$lib/components/ui/button.svelte';
	import { ShoppingCartIcon } from 'phosphor-svelte';
	import * as Tabs from '$lib/components/ui/tabs';
	import { animate, stagger, inView } from 'motion';
	import { onMount } from 'svelte';

	import addonsData from '$lib/data/addons.json';
	import amdRyzenData from '$lib/data/amd-ryzen.json';
	import appleData from '$lib/data/apple.json';
	import bgpIpTransitData from '$lib/data/bgp-ip-transit.json';
	import clusterData from '$lib/data/cluster.json';
	import dualXeonData from '$lib/data/dual-xeon.json';
	import intelCoreData from '$lib/data/intel-core.json';
	import intelXeonDdr3Data from '$lib/data/intel-xeon-ddr3.json';
	import intelXeonDdr4Data from '$lib/data/intel-xeon-ddr4.json';
	import nvidiaData from '$lib/data/nvidia.json';

	type PackageItem = Record<string, unknown>;
	type CategoryData = {
		category?: {
			slug?: string;
			name?: string;
		};
		items?: PackageItem[];
	};

	type Category = {
		slug: string;
		name: string;
		icon: string | null;
		data: CategoryData;
		activeColor: string;
		inactiveColor: string;
		activeShadow: string;
		activeTextClass: string;
		inactiveClass: string;
	};

	type Column = {
		key: string;
		label: string;
	};

	const blueShadow =
		'0 28px 8px 0 rgba(24, 117, 250, 0), 0 18px 7px 0 rgba(24, 117, 250, 0.01), 0 10px 6px 0 rgba(24, 117, 250, 0.05), 0 5px 5px 0 rgba(24, 117, 250, 0.09), 0 1px 2px 0 rgba(24, 117, 250, 0.1)';
	const orangeShadow =
		'0 28px 8px 0 rgba(243, 73, 0, 0), 0 18px 7px 0 rgba(243, 73, 0, 0.01), 0 10px 6px 0 rgba(243, 73, 0, 0.05), 0 5px 5px 0 rgba(243, 73, 0, 0.09), 0 1px 2px 0 rgba(243, 73, 0, 0.1)';
	const blackShadow =
		'0 28px 8px 0 rgba(18, 18, 18, 0), 0 18px 7px 0 rgba(18, 18, 18, 0.01), 0 10px 6px 0 rgba(18, 18, 18, 0.05), 0 5px 5px 0 rgba(18, 18, 18, 0.09), 0 1px 2px 0 rgba(18, 18, 18, 0.1)';
	const greenShadow =
		'0 28px 8px 0 rgba(118, 185, 0, 0), 0 18px 7px 0 rgba(118, 185, 0, 0.01), 0 10px 6px 0 rgba(118, 185, 0, 0.05), 0 5px 5px 0 rgba(118, 185, 0, 0.09), 0 1px 2px 0 rgba(118, 185, 0, 0.1)';

	const categories: Category[] = [
		{
			slug: 'intel-core',
			name: 'Intel Core',
			icon: '/os/os_intel.png',
			data: intelCoreData,
			activeColor: '#1875fa',
			inactiveColor: 'rgba(24, 117, 250, 0.12)',
			activeShadow: blueShadow,
			activeTextClass: 'text-primary',
			inactiveClass: 'text-[#959595] hover:text-primary [&_img]:opacity-75'
		},
		{
			slug: 'amd-ryzen',
			name: 'AMD Ryzen',
			icon: '/os/os_ryzen.png',
			data: amdRyzenData,
			activeColor: '#f34900',
			inactiveColor: 'rgba(243, 73, 0, 0.12)',
			activeShadow: orangeShadow,
			activeTextClass: 'text-primary',
			inactiveClass: 'text-[#959595] hover:text-primary [&_img]:opacity-75'
		},
		{
			slug: 'apple-silicon',
			name: 'Apple Silicon',
			icon: null,
			data: appleData,
			activeColor: '#121212',
			inactiveColor: 'rgba(18, 18, 18, 0.08)',
			activeShadow: blackShadow,
			activeTextClass: 'text-primary',
			inactiveClass: 'text-[#959595] hover:text-primary'
		},
		{
			slug: 'nvidia',
			name: 'VGA NVIDIA',
			icon: '/os/os_vga.png',
			data: nvidiaData,
			activeColor: '#76b900',
			inactiveColor: 'rgba(118, 185, 0, 0.12)',
			activeShadow: greenShadow,
			activeTextClass: 'text-[#4A7200]',
			inactiveClass: 'text-[#959595] hover:text-[#4A7200] [&_img]:opacity-75'
		},
		{
			slug: 'intel-xeon-ddr4',
			name: 'Intel Xeon DDR4',
			icon: '/os/os_xeon.png',
			data: intelXeonDdr4Data,
			activeColor: '#121212',
			inactiveColor: 'rgba(18, 18, 18, 0.08)',
			activeShadow: blackShadow,
			activeTextClass: 'text-primary',
			inactiveClass: 'text-[#959595] hover:text-primary [&_img]:opacity-75'
		},
		{
			slug: 'intel-xeon-ddr3',
			name: 'Intel Xeon DDR3',
			icon: '/os/os_xeon.png',
			data: intelXeonDdr3Data,
			activeColor: '#121212',
			inactiveColor: 'rgba(18, 18, 18, 0.08)',
			activeShadow: blackShadow,
			activeTextClass: 'text-primary',
			inactiveClass: 'text-[#959595] hover:text-primary [&_img]:opacity-75'
		},
		{
			slug: 'dual-xeon',
			name: 'Dual Xeon',
			icon: '/os/os_xeon.png',
			data: dualXeonData,
			activeColor: '#121212',
			inactiveColor: 'rgba(18, 18, 18, 0.08)',
			activeShadow: blackShadow,
			activeTextClass: 'text-primary',
			inactiveClass: 'text-[#959595] hover:text-primary [&_img]:opacity-75'
		},
		{
			slug: 'cluster-private-cloud',
			name: 'Cluster / Private Cloud',
			icon: '/os/os_proxmox.svg',
			data: clusterData,
			activeColor: '#121212',
			inactiveColor: 'rgba(18, 18, 18, 0.08)',
			activeShadow: blackShadow,
			activeTextClass: 'text-primary',
			inactiveClass: 'text-[#959595] hover:text-primary [&_img]:opacity-75'
		},
		{
			slug: 'bgp-ip-transit',
			name: 'BGP IP Transit',
			icon: null,
			data: bgpIpTransitData,
			activeColor: '#1875fa',
			inactiveColor: 'rgba(24, 117, 250, 0.12)',
			activeShadow: blueShadow,
			activeTextClass: 'text-primary',
			inactiveClass: 'text-[#959595] hover:text-primary'
		},
		{
			slug: 'addons',
			name: 'Addons',
			icon: null,
			data: addonsData,
			activeColor: '#1875fa',
			inactiveColor: 'rgba(24, 117, 250, 0.12)',
			activeShadow: blueShadow,
			activeTextClass: 'text-primary',
			inactiveClass: 'text-[#959595] hover:text-primary'
		}
	];

	const osIcons: Record<string, string> = {
		Windows: '/os/os_windows.svg',
		Ubuntu: '/os/os_ubuntu.svg',
		Debian: '/os/os_debian.svg',
		Proxmox: '/os/os_proxmox.svg'
	};

	const actionLabels: Record<string, string> = {
		available: 'Order',
		coming_soon: 'Coming Soon',
		limited_order: 'Limited Order',
		on_develop: 'On Develop',
		contact_us: 'Contact Us'
	};

	let activeTab = $state(categories[0].slug);

	const activeCategory = $derived(
		categories.find((category) => category.slug === activeTab) ?? categories[0]
	);
	const activeRows = $derived(toArray(activeCategory.data.items));
	const activeColumns = $derived(getColumnsByCategory(activeCategory.slug));

	let sectionEl = $state<HTMLElement | null>(null);
	let headingEl = $state<HTMLElement | null>(null);
	let tabsEl = $state<HTMLElement | null>(null);
	let contentEl = $state<HTMLElement | null>(null);

	function toArray<T>(value: unknown): T[] {
		return Array.isArray(value) ? (value as T[]) : [];
	}

	function getText(item: PackageItem, key: string) {
		const value = item[key];
		if (value === null || value === undefined || value === '') return '-';
		return String(value);
	}

	function getPrice(item: PackageItem) {
		return getText(item, 'price_monthly_formatted');
	}

	function getStatus(item: PackageItem) {
		const status = item.status;
		return typeof status === 'string' ? status : 'available';
	}

	function getActionLabel(item: PackageItem, fallbackStatus: string | undefined = undefined) {
		return actionLabels[fallbackStatus ?? getStatus(item)] ?? 'Order';
	}

	function isActionDisabled(item: PackageItem, fallbackStatus: string | undefined = undefined) {
		return ['coming_soon', 'on_develop'].includes(fallbackStatus ?? getStatus(item));
	}

	function getMemory(item: PackageItem) {
		return [item.memory, item.memory_type].filter(Boolean).join(' ') || '-';
	}

	function getCpuMeta(item: PackageItem) {
		return [item.vcpu, item.clock_speed].filter(Boolean).join(' / ') || '-';
	}

	function getGpu(item: PackageItem) {
		return [item.gpu, item.gpu_memory].filter(Boolean).join(' / ') || '-';
	}

	function formatStorage(storage: unknown) {
		return toArray<PackageItem>(storage)
			.map((item) => [item.type, item.size].filter(Boolean).join(' '))
			.filter(Boolean);
	}

	function getLocationFlag(item: PackageItem) {
		if (item.location === 'ID') return 'ID';
		return typeof item.location === 'string' ? item.location : '';
	}

	function getColumnsByCategory(categorySlug: string): Column[] {
		const base = [{ key: 'package', label: 'Paket' }];

		if (
			['intel-core', 'amd-ryzen', 'intel-xeon-ddr4', 'intel-xeon-ddr3', 'dual-xeon'].includes(
				categorySlug
			)
		) {
			return [
				...base,
				{ key: 'cpu', label: 'CPU' },
				{ key: 'memory', label: 'RAM' },
				{ key: 'storage', label: 'Storage' },
				{ key: 'os', label: 'Pilihan OS' },
				{ key: 'price', label: 'Harga' },
				{ key: 'action', label: 'Action' }
			];
		}

		if (categorySlug === 'nvidia') {
			return [
				...base,
				{ key: 'cpu', label: 'CPU' },
				{ key: 'gpu', label: 'GPU' },
				{ key: 'memory', label: 'RAM' },
				{ key: 'storage', label: 'Storage' },
				{ key: 'price', label: 'Harga' },
				{ key: 'action', label: 'Action' }
			];
		}

		if (categorySlug === 'apple-silicon') {
			return [
				...base,
				{ key: 'type', label: 'Type' },
				{ key: 'memory', label: 'Memory' },
				{ key: 'storage', label: 'Storage' },
				{ key: 'supported_apps', label: 'Supported App' },
				{ key: 'price', label: 'Harga' },
				{ key: 'action', label: 'Action' }
			];
		}

		if (categorySlug === 'cluster-private-cloud') {
			return [
				...base,
				{ key: 'type', label: 'Type' },
				{ key: 'memory', label: 'Memory' },
				{ key: 'storage', label: 'Storage' },
				{ key: 'virtualization', label: 'Virtualization' },
				{ key: 'price', label: 'Harga' },
				{ key: 'action', label: 'Action' }
			];
		}

		if (categorySlug === 'bgp-ip-transit') {
			return [
				...base,
				{ key: 'connection_type', label: 'Type Koneksi' },
				{ key: 'speed', label: 'Speed' },
				{ key: 'anti_ddos', label: 'Anti DDoS' },
				{ key: 'byo_ip', label: 'BYO IP' },
				{ key: 'price', label: 'Harga' },
				{ key: 'action', label: 'Action' }
			];
		}

		return [
			...base,
			{ key: 'type', label: 'Type' },
			{ key: 'size', label: 'Size' },
			{ key: 'suitable', label: 'Suitable' },
			{ key: 'price', label: 'Harga' },
			{ key: 'action', label: 'Action' }
		];
	}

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
			Dedicated Server Package
		</h2>
		<p class="max-w-5xl text-base font-normal text-primary md:text-lg">
			Nikmati performa server fisik dedicated dengan harga yang tetap masuk akal. Cocok untuk
			kebutuhan komputasi berat, deployment aplikasi, private server, hingga workload yang butuh
			resource stabil tanpa berbagi dengan pengguna lain.
		</p>
	</div>

	<Tabs.Root bind:value={activeTab} class="w-full">
		<div bind:this={tabsEl} style="opacity: 0;">
			<Tabs.List
				class="mb-8 flex !h-auto w-full [scrollbar-width:none] flex-nowrap items-center justify-start gap-3 overflow-x-auto overflow-y-hidden bg-transparent px-4 pt-10 pb-12 [-ms-overflow-style:none] lg:mb-10 lg:flex-wrap lg:justify-center lg:gap-x-4 lg:gap-y-5 lg:overflow-visible lg:px-0 lg:pt-0 lg:pb-6 [&::-webkit-scrollbar]:hidden"
			>
				{#each categories as category (category.slug)}
					<Tabs.Trigger
						value={category.slug}
						onclick={() => (activeTab = category.slug)}
						style={`border-color: ${activeTab === category.slug ? category.activeColor : category.inactiveColor}; box-shadow: ${activeTab === category.slug ? category.activeShadow : '0 4px 14px 0 rgba(18, 18, 18, 0.08)'};`}
						class={`flex h-[54px] shrink-0 cursor-pointer items-center gap-3 rounded-full border-2 bg-white px-5 py-0 text-sm font-bold tracking-normal transition-all duration-200 hover:-translate-y-0.5 md:h-[60px] md:px-6 md:text-base ${activeTab === category.slug ? `${category.activeTextClass} [&_img]:opacity-100` : category.inactiveClass}`}
					>
						{#if category.icon}
							<img
								src={category.icon}
								alt={category.name}
								class="h-6 w-auto object-contain transition-opacity md:h-7"
							/>
						{:else if category.slug === 'apple-silicon'}
							<svg
								class="h-6 w-auto md:h-7"
								viewBox="0 0 384 512"
								fill="currentColor"
								xmlns="http://www.w3.org/2000/svg"
								><path
									d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"
								/></svg
							>
						{/if}
						{category.name}
					</Tabs.Trigger>
				{/each}
			</Tabs.List>
		</div>

		<div bind:this={contentEl} style="opacity: 0;">
			<Tabs.Content value={activeCategory.slug} class="mt-0 outline-none">
				<div class="overflow-hidden rounded-2xl border border-[#EEF0F3] bg-white">
					<div class="overflow-x-auto">
						<table class="w-full min-w-[1024px] border-collapse text-left">
							<thead class="bg-[#F7F8FA]">
								<tr>
									{#each activeColumns as column (column.key)}
										<th class="px-6 py-5 text-sm font-bold whitespace-nowrap text-[#4B5563]">
											{column.label}
										</th>
									{/each}
								</tr>
							</thead>
							<tbody>
								{#each activeRows as item, index (`${getText(item, 'package')}-${index}`)}
									<tr
										class="border-b border-[#EEF0F3] transition-colors last:border-b-0 hover:bg-gray-50"
									>
										{#each activeColumns as column (column.key)}
											<td class="px-6 py-6 align-middle text-sm text-[#667085]">
												{#if column.key === 'package'}
													<div class="flex items-center gap-4">
														{#if activeCategory.icon}
															<div
																class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white"
															>
																<img
																	src={activeCategory.icon}
																	alt={activeCategory.name}
																	class="max-h-8 max-w-8 object-contain"
																/>
															</div>
														{/if}
														<div>
															<div class="font-semibold text-[#1F2937]">
																{getText(item, 'package')}
															</div>
															{#if getLocationFlag(item)}
																<div class="mt-1 text-xs font-medium text-[#667085]">
																	{getLocationFlag(item)}
																</div>
															{/if}
														</div>
													</div>
												{:else if column.key === 'cpu'}
													<div>
														<div class="font-medium text-[#1F2937]">{getText(item, 'cpu')}</div>
														<div class="mt-1 text-sm text-[#667085]">{getCpuMeta(item)}</div>
													</div>
												{:else if column.key === 'memory'}
													<span class="font-medium text-[#1F2937]">{getMemory(item)}</span>
												{:else if column.key === 'storage'}
													{@const storageItems = formatStorage(item.storage)}
													{#if storageItems.length}
														<div class="flex flex-col gap-1 text-[#667085]">
															{#each storageItems as storageItem}
																<span>{storageItem}</span>
															{/each}
														</div>
													{:else}
														<span>-</span>
													{/if}
												{:else if column.key === 'os'}
													{@const osOptions = toArray<string>(item.os_options)}
													{#if osOptions.length}
														<div class="flex flex-wrap items-center gap-2">
															{#each osOptions as os}
																{#if osIcons[os]}
																	<span
																		title={os}
																		class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white"
																	>
																		<img
																			src={osIcons[os]}
																			alt={os}
																			class="h-6 w-6 object-contain"
																		/>
																	</span>
																{:else}
																	<span
																		class="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#667085]"
																	>
																		{os}
																	</span>
																{/if}
															{/each}
														</div>
													{:else}
														<span>-</span>
													{/if}
												{:else if column.key === 'gpu'}
													<span class="font-medium text-[#1F2937]">{getGpu(item)}</span>
												{:else if column.key === 'supported_apps'}
													{@const apps = toArray<string>(item.supported_apps)}
													{#if apps.length}
														<div class="flex flex-wrap gap-2">
															{#each apps as app}
																<span
																	class="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#667085]"
																>
																	{app}
																</span>
															{/each}
														</div>
													{:else}
														<span>-</span>
													{/if}
												{:else if column.key === 'virtualization'}
													<span class="font-medium text-[#1F2937]">
														{getText(item, 'virtualization') === '-'
															? 'Proxmox'
															: getText(item, 'virtualization')}
													</span>
												{:else if column.key === 'price'}
													<span class="font-semibold text-[#1677FF]">{getPrice(item)}</span>
												{:else if column.key === 'action'}
													<Button
														size="fit"
														iconLeft={ShoppingCartIcon}
														disabled={isActionDisabled(
															item,
															activeCategory.slug === 'addons' ? 'contact_us' : undefined
														)}
														class={`flex min-w-[128px] items-center justify-center gap-2 rounded-[10px] px-5 py-2.5 text-sm font-semibold text-white ${isActionDisabled(item, activeCategory.slug === 'addons' ? 'contact_us' : undefined) ? 'cursor-not-allowed bg-[#D0D5DD] hover:bg-[#D0D5DD]' : 'bg-[#1677FF] hover:bg-[#0F63D8]'}`}
													>
														{getActionLabel(
															item,
															activeCategory.slug === 'addons' ? 'contact_us' : undefined
														)}
													</Button>
												{:else}
													<span>{getText(item, column.key)}</span>
												{/if}
											</td>
										{/each}
									</tr>
								{:else}
									<tr>
										<td
											colspan={activeColumns.length}
											class="px-6 py-14 text-center text-sm text-[#667085]"
										>
											Belum ada package tersedia untuk kategori ini.
										</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				</div>
			</Tabs.Content>
		</div>
	</Tabs.Root>
</section>
