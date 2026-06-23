import { useMemo, useState } from 'react';

import addonsData from '../../data/addons.json';
import amdRyzenData from '../../data/amd-ryzen.json';
import appleData from '../../data/apple.json';
import bgpIpTransitData from '../../data/bgp-ip-transit.json';
import clusterData from '../../data/cluster.json';
import dualXeonData from '../../data/dual-xeon.json';
import intelCoreData from '../../data/intel-core.json';
import intelXeonDdr3Data from '../../data/intel-xeon-ddr3.json';
import intelXeonDdr4Data from '../../data/intel-xeon-ddr4.json';
import nvidiaData from '../../data/nvidia.json';

const categories = [
	{
		slug: 'intel-core',
		label: 'Intel Core',
		icon: '/os/os_intel.png',
		data: intelCoreData,
		type: 'standard'
	},
	{
		slug: 'amd-ryzen',
		label: 'AMD Ryzen',
		icon: '/os/os_ryzen.png',
		data: amdRyzenData,
		type: 'standard'
	},
	{
		slug: 'apple-silicon',
		label: 'Apple Silicon',
		icon: null,
		data: appleData,
		type: 'apple'
	},
	{
		slug: 'nvidia',
		label: 'VGA NVIDIA',
		icon: '/os/os_vga.png',
		data: nvidiaData,
		type: 'nvidia'
	},
	{
		slug: 'intel-xeon-ddr4',
		label: 'Intel Xeon DDR4',
		icon: '/os/os_xeon.png',
		data: intelXeonDdr4Data,
		type: 'standard'
	},
	{
		slug: 'intel-xeon-ddr3',
		label: 'Intel Xeon DDR3',
		icon: '/os/os_xeon.png',
		data: intelXeonDdr3Data,
		type: 'standard'
	},
	{
		slug: 'dual-xeon',
		label: 'Dual Xeon',
		icon: '/os/os_xeon.png',
		data: dualXeonData,
		type: 'standard'
	},
	{
		slug: 'cluster-private-cloud',
		label: 'Cluster / Private Cloud',
		icon: '/os/os_proxmox.svg',
		data: clusterData,
		type: 'cluster'
	},
	{
		slug: 'bgp-ip-transit',
		label: 'BGP IP Transit',
		icon: null,
		data: bgpIpTransitData,
		type: 'bgp'
	},
	{
		slug: 'addons',
		label: 'Addons',
		icon: null,
		data: addonsData,
		type: 'addons'
	}
];

const actionLabels = {
	available: 'Order',
	coming_soon: 'Coming Soon',
	limited_order: 'Limited Order',
	on_develop: 'On Develop',
	contact_us: 'Contact Us'
};

const osIcons = {
	Windows: '/os/os_windows.svg',
	Ubuntu: '/os/os_ubuntu.svg',
	Debian: '/os/os_debian.svg',
	Proxmox: '/os/os_proxmox.svg'
};

function toArray(value) {
	return Array.isArray(value) ? value : [];
}

function formatStorage(storage) {
	const items = toArray(storage);

	if (!items.length) return '-';

	return (
		<div className="flex flex-col gap-1">
			{items.map((item, index) => (
				<span key={`${item?.type || 'storage'}-${item?.size || index}`} className="block">
					{[item?.type, item?.size].filter(Boolean).join(' ') || '-'}
				</span>
			))}
		</div>
	);
}

function formatMemory(item) {
	return [item?.memory, item?.memory_type].filter(Boolean).join(' ') || '-';
}

function renderActionButton(status) {
	const label = actionLabels[status] || 'Order';
	const isDisabled = ['coming_soon', 'on_develop'].includes(status);

	return (
		<button
			type="button"
			disabled={isDisabled}
			className="inline-flex min-w-[112px] items-center justify-center rounded-[10px] bg-[#1677FF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F63D8] disabled:cursor-not-allowed disabled:bg-[#D0D5DD] disabled:text-white"
		>
			{label}
		</button>
	);
}

function renderOSOptions(osOptions) {
	const options = toArray(osOptions);

	if (!options.length) return '-';

	return (
		<div className="flex flex-wrap items-center gap-2">
			{options.map((os) => {
				const icon = osIcons[os];

				return icon ? (
					<span
						key={os}
						title={os}
						className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white"
					>
						<img src={icon} alt={os} className="h-6 w-6 object-contain" />
					</span>
				) : (
					<span
						key={os}
						className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#667085]"
					>
						{os}
					</span>
				);
			})}
		</div>
	);
}

function renderBadges(values) {
	const items = toArray(values);

	if (!items.length) return '-';

	return (
		<div className="flex flex-wrap gap-2">
			{items.map((value) => (
				<span
					key={value}
					className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#667085]"
				>
					{value}
				</span>
			))}
		</div>
	);
}

function getLocationFlag(location) {
	if (!location) return null;
	if (location === 'ID') return '🇮🇩';
	return location;
}

function PackageCell({ item, category }) {
	const flag = getLocationFlag(item?.location);

	return (
		<div className="flex items-center gap-4">
			{category.icon ? (
				<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">
					<img src={category.icon} alt="" className="max-h-8 max-w-8 object-contain" />
				</span>
			) : null}
			<div className="min-w-0">
				<div className="font-semibold text-[#1F2937]">{item?.package || '-'}</div>
				{flag ? <div className="mt-1 text-sm text-[#667085]">{flag}</div> : null}
			</div>
		</div>
	);
}

function PriceCell({ item }) {
	return (
		<span className="font-semibold text-[#1677FF]">
			{item?.price_monthly_formatted || item?.price_monthly || '-'}
		</span>
	);
}

function CpuCell({ item }) {
	return (
		<div>
			<div className="font-medium text-[#1F2937]">{item?.cpu || '-'}</div>
			<div className="mt-1 text-sm text-[#667085]">
				{[item?.vcpu, item?.clock_speed].filter(Boolean).join(' / ') || '-'}
			</div>
		</div>
	);
}

function getColumnsByCategory(categorySlug) {
	const base = [
		{
			key: 'package',
			label: 'Paket',
			render: (item, category) => <PackageCell item={item} category={category} />
		}
	];

	if (
		['intel-core', 'amd-ryzen', 'intel-xeon-ddr4', 'intel-xeon-ddr3', 'dual-xeon'].includes(
			categorySlug
		)
	) {
		return [
			...base,
			{ key: 'cpu', label: 'CPU', render: (item) => <CpuCell item={item} /> },
			{ key: 'memory', label: 'RAM', render: (item) => formatMemory(item) },
			{ key: 'storage', label: 'Storage', render: (item) => formatStorage(item?.storage) },
			{ key: 'os', label: 'Pilihan OS', render: (item) => renderOSOptions(item?.os_options) },
			{ key: 'price', label: 'Harga', render: (item) => <PriceCell item={item} /> },
			{ key: 'action', label: 'Action', render: (item) => renderActionButton(item?.status) }
		];
	}

	if (categorySlug === 'nvidia') {
		return [
			...base,
			{ key: 'cpu', label: 'CPU', render: (item) => <CpuCell item={item} /> },
			{
				key: 'gpu',
				label: 'GPU',
				render: (item) => [item?.gpu, item?.gpu_memory].filter(Boolean).join(' / ') || '-'
			},
			{ key: 'memory', label: 'RAM', render: (item) => item?.memory || '-' },
			{ key: 'storage', label: 'Storage', render: (item) => formatStorage(item?.storage) },
			{ key: 'price', label: 'Harga', render: (item) => <PriceCell item={item} /> },
			{ key: 'action', label: 'Action', render: (item) => renderActionButton(item?.status) }
		];
	}

	if (categorySlug === 'apple-silicon') {
		return [
			...base,
			{ key: 'type', label: 'Type', render: (item) => item?.type || '-' },
			{ key: 'memory', label: 'Memory', render: (item) => item?.memory || '-' },
			{ key: 'storage', label: 'Storage', render: (item) => formatStorage(item?.storage) },
			{
				key: 'supported_apps',
				label: 'Supported App',
				render: (item) => renderBadges(item?.supported_apps)
			},
			{ key: 'price', label: 'Harga', render: (item) => <PriceCell item={item} /> },
			{ key: 'action', label: 'Action', render: (item) => renderActionButton(item?.status) }
		];
	}

	if (categorySlug === 'cluster-private-cloud') {
		return [
			...base,
			{ key: 'type', label: 'Type', render: (item) => item?.type || '-' },
			{ key: 'memory', label: 'Memory', render: (item) => item?.memory || '-' },
			{ key: 'storage', label: 'Storage', render: (item) => formatStorage(item?.storage) },
			{
				key: 'virtualization',
				label: 'Virtualization',
				render: (item) => item?.virtualization || 'Proxmox'
			},
			{ key: 'price', label: 'Harga', render: (item) => <PriceCell item={item} /> },
			{ key: 'action', label: 'Action', render: (item) => renderActionButton(item?.status) }
		];
	}

	if (categorySlug === 'bgp-ip-transit') {
		return [
			...base,
			{
				key: 'connection_type',
				label: 'Type Koneksi',
				render: (item) => item?.connection_type || '-'
			},
			{ key: 'speed', label: 'Speed', render: (item) => item?.speed || '-' },
			{ key: 'anti_ddos', label: 'Anti DDoS', render: (item) => item?.anti_ddos || '-' },
			{ key: 'byo_ip', label: 'BYO IP', render: (item) => item?.byo_ip || '-' },
			{ key: 'price', label: 'Harga', render: (item) => <PriceCell item={item} /> },
			{ key: 'action', label: 'Action', render: () => renderActionButton('available') }
		];
	}

	return [
		...base,
		{ key: 'type', label: 'Type', render: (item) => item?.type || '-' },
		{ key: 'size', label: 'Size', render: (item) => item?.size || '-' },
		{ key: 'suitable', label: 'Suitable', render: (item) => item?.suitable || '-' },
		{ key: 'price', label: 'Harga', render: (item) => <PriceCell item={item} /> },
		{ key: 'action', label: 'Action', render: () => renderActionButton('contact_us') }
	];
}

export default function PricingTable() {
	const [activeCategory, setActiveCategory] = useState(categories[0].slug);
	const category = categories.find((item) => item.slug === activeCategory) || categories[0];
	const rows = toArray(category?.data?.items);
	const columns = useMemo(() => getColumnsByCategory(category.slug), [category.slug]);

	return (
		<section className="w-full bg-white px-6 py-16">
			<div className="mx-auto max-w-[1200px]">
				<div className="mx-auto mb-10 max-w-4xl text-center">
					<h2 className="text-3xl font-bold tracking-normal text-[#1F2937] md:text-5xl">
						Dedicated Server Package
					</h2>
					<p className="mt-5 text-base leading-7 text-[#667085] md:text-lg">
						Nikmati performa server fisik dedicated dengan harga yang tetap masuk akal. Cocok untuk
						kebutuhan komputasi berat, deployment aplikasi, private server, hingga workload yang
						butuh resource stabil tanpa berbagi dengan pengguna lain.
					</p>
				</div>

				<div className="mb-8 flex flex-wrap justify-center gap-3">
					{categories.map((item) => {
						const isActive = item.slug === activeCategory;

						return (
							<button
								key={item.slug}
								type="button"
								onClick={() => setActiveCategory(item.slug)}
								className={[
									'inline-flex h-12 items-center gap-2 rounded-full border bg-white px-5 text-sm font-semibold transition-all md:h-14 md:px-6 md:text-base',
									isActive
										? 'border-[#1677FF] text-[#1F2937] shadow-[0_12px_28px_rgba(22,119,255,0.14)]'
										: 'border-[#E5E7EB] text-[#98A2B3] hover:border-[#B9D8FF] hover:text-[#1F2937]'
								].join(' ')}
							>
								{item.icon ? (
									<img src={item.icon} alt="" className="h-6 w-auto object-contain" />
								) : null}
								{item.label}
							</button>
						);
					})}
				</div>

				<div className="overflow-hidden rounded-2xl border border-[#EEF0F3] bg-white">
					<div className="overflow-x-auto">
						<table className="w-full min-w-[1024px] border-collapse text-left">
							<thead className="bg-[#F7F8FA]">
								<tr>
									{columns.map((column) => (
										<th
											key={column.key}
											className="px-6 py-5 text-sm font-bold whitespace-nowrap text-[#4B5563]"
										>
											{column.label}
										</th>
									))}
								</tr>
							</thead>
							<tbody>
								{rows.length ? (
									rows.map((item, rowIndex) => (
										<tr
											key={`${item?.package || category.slug}-${rowIndex}`}
											className="border-b border-[#EEF0F3] last:border-b-0"
										>
											{columns.map((column) => (
												<td
													key={column.key}
													className="px-6 py-6 align-middle text-sm text-[#667085]"
												>
													{column.render(item, category)}
												</td>
											))}
										</tr>
									))
								) : (
									<tr>
										<td
											colSpan={columns.length}
											className="px-6 py-14 text-center text-sm text-[#667085]"
										>
											Belum ada package tersedia untuk kategori ini.
										</td>
									</tr>
								)}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</section>
	);
}

export { categories, formatStorage, getColumnsByCategory, renderActionButton, renderOSOptions };
