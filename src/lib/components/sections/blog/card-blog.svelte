<script lang="ts">
	import { resolve } from '$app/paths';
	import { Pagination } from 'bits-ui';

	type BlogPost = {
		title: string;
		category: string;
		description: string;
	};

	const posts: BlogPost[] = [
		{
			title: 'Perbedaan Data Center Colocation vs Hyperscale',
			category: 'Dasar & Edukasi',
			description:
				'Perbedaan data center colocation vs hyperscale menjadi pertimbangan krusial ketika kebutuhan data perusahaan mulai melampaui kapasitas kantor. Dalam menentukan strategi...'
		},
		{
			title: 'Shared Hosting Optimal',
			category: 'Comparison & Review',
			description:
				'Shared hosting tetap menjadi pilihan praktis untuk website bisnis, landing page, dan blog yang membutuhkan pengelolaan sederhana dengan performa stabil.'
		},
		{
			title: 'Dedicated Server Premium',
			category: 'Comparison & Review',
			description:
				'Dedicated server premium memberi kontrol penuh atas resource, keamanan, dan konfigurasi untuk aplikasi penting dengan kebutuhan performa konsisten.'
		},
		{
			title: 'VPS Hosting Terjangkau',
			category: 'Comparison & Review',
			description:
				'VPS hosting cocok untuk tim yang membutuhkan fleksibilitas server virtual tanpa biaya sebesar dedicated server fisik.'
		},
		{
			title: 'NVIDIA Server Murah',
			category: 'Comparison & Review',
			description:
				'Server berbasis GPU NVIDIA membantu workload AI, rendering, dan komputasi paralel berjalan lebih cepat dengan biaya yang tetap efisien.'
		},
		{
			title: 'RDP Server Murah',
			category: 'Comparison & Review',
			description:
				'RDP server memungkinkan akses desktop jarak jauh yang responsif untuk kebutuhan kerja remote, administrasi sistem, dan operasional harian.'
		},
		{
			title: 'Cloud Backup untuk Bisnis',
			category: 'Dasar & Edukasi',
			description:
				'Cloud backup menjaga data bisnis tetap aman dengan replikasi, jadwal otomatis, dan pemulihan cepat saat terjadi gangguan.'
		},
		{
			title: 'Load Balancer untuk Aplikasi',
			category: 'Dasar & Edukasi',
			description:
				'Load balancer membantu mendistribusikan trafik ke beberapa server agar aplikasi tetap stabil ketika jumlah pengguna meningkat.'
		},
		{
			title: 'Private Network Server',
			category: 'Comparison & Review',
			description:
				'Private network memberi jalur komunikasi internal yang lebih aman dan cepat antar server dalam satu infrastruktur.'
		},
		{
			title: 'Object Storage Hemat',
			category: 'Comparison & Review',
			description:
				'Object storage ideal untuk menyimpan file statis, media, backup, dan arsip dalam skala besar dengan pengelolaan sederhana.'
		},
		{
			title: 'Firewall untuk Server',
			category: 'Dasar & Edukasi',
			description:
				'Firewall membantu membatasi akses, menyaring trafik, dan menambah lapisan keamanan pada server produksi.'
		},
		{
			title: 'Monitoring Infrastruktur',
			category: 'Dasar & Edukasi',
			description:
				'Monitoring membantu tim membaca performa server, mendeteksi anomali, dan merespons masalah sebelum berdampak ke pengguna.'
		},
		{
			title: 'Bare Metal vs Cloud VM',
			category: 'Comparison & Review',
			description:
				'Bare metal dan cloud VM punya karakter berbeda dalam performa, biaya, isolasi resource, dan fleksibilitas deployment.'
		},
		{
			title: 'Optimasi Database Server',
			category: 'Dasar & Edukasi',
			description:
				'Optimasi database mencakup tuning konfigurasi, indexing, caching, dan pemilihan storage agar query berjalan lebih cepat.'
		},
		{
			title: 'Server untuk E-commerce',
			category: 'Comparison & Review',
			description:
				'E-commerce membutuhkan server yang stabil, aman, dan mudah diskalakan untuk menghadapi lonjakan trafik saat promosi.'
		},
		{
			title: 'Kubernetes untuk Startup',
			category: 'Dasar & Edukasi',
			description:
				'Kubernetes membantu mengelola container, deployment, scaling, dan service discovery dalam ekosistem aplikasi modern.'
		},
		{
			title: 'High Availability Server',
			category: 'Dasar & Edukasi',
			description:
				'High availability dirancang agar layanan tetap berjalan meskipun salah satu komponen infrastruktur mengalami gangguan.'
		},
		{
			title: 'SSD NVMe untuk Hosting',
			category: 'Comparison & Review',
			description:
				'SSD NVMe menawarkan latency rendah dan throughput tinggi untuk website, database, dan aplikasi yang sensitif terhadap waktu respons.'
		},
		{
			title: 'CDN untuk Website Cepat',
			category: 'Dasar & Edukasi',
			description:
				'CDN mempercepat distribusi konten dengan menyimpan cache di lokasi yang lebih dekat dengan pengguna akhir.'
		},
		{
			title: 'Server Game Private',
			category: 'Comparison & Review',
			description:
				'Server game private membutuhkan koneksi stabil, latency rendah, dan resource konsisten agar pengalaman bermain tetap lancar.'
		},
		{
			title: 'Disaster Recovery Plan',
			category: 'Dasar & Edukasi',
			description:
				'Disaster recovery plan memastikan bisnis punya langkah pemulihan jelas saat terjadi insiden besar pada sistem utama.'
		},
		{
			title: 'Managed Server Indonesia',
			category: 'Comparison & Review',
			description:
				'Managed server membantu tim fokus pada produk karena konfigurasi, keamanan, dan pemeliharaan server ditangani provider.'
		},
		{
			title: 'Keamanan SSH Server',
			category: 'Dasar & Edukasi',
			description:
				'Keamanan SSH dapat ditingkatkan melalui key-based login, pembatasan user, firewall, dan audit akses berkala.'
		},
		{
			title: 'Hybrid Cloud Strategy',
			category: 'Dasar & Edukasi',
			description:
				'Hybrid cloud menggabungkan infrastruktur privat dan publik untuk mendapat keseimbangan antara kontrol, biaya, dan fleksibilitas.'
		}
	];

	const postsPerPage = 6;
	let page = $state(2);

	const paginatedPosts = $derived(
		posts.slice((page - 1) * postsPerPage, (page - 1) * postsPerPage + postsPerPage)
	);
</script>

<section class="bg-white px-7 py-8 md:px-10 lg:px-7">
	<div class="mx-auto max-w-[1360px]">
		<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each paginatedPosts as post (post.title)}
				<article
					class="group relative flex min-h-[482px] overflow-hidden rounded-[10px] bg-[#1f1f1f] p-6 text-white md:min-h-[486px] md:p-8 lg:min-h-[482px]"
				>
					<div
						class="mt-auto flex max-w-[360px] flex-col items-start transition-transform duration-500 ease-out group-hover:-translate-y-1"
					>
						<span
							class="mb-5 inline-flex h-9 min-w-[149px] items-center justify-center rounded-full border border-white/45 bg-white/8 px-6 text-xs font-bold text-white"
						>
							{post.category}
						</span>

						<h2 class="text-[25px] leading-[1.18] font-bold tracking-normal md:text-[26px]">
							{post.title}
						</h2>

						<div
							class="grid grid-rows-[0fr] opacity-0 transition-all duration-500 ease-out group-hover:mt-5 group-hover:grid-rows-[1fr] group-hover:opacity-100"
						>
							<div class="overflow-hidden">
								<p class="text-[13px] leading-[1.55] font-normal text-white/82">
									{post.description}
								</p>

								<a
									href={resolve('/blog')}
									class="mt-4 inline-flex h-11 items-center justify-center rounded-[6px] border border-white px-4 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-white hover:text-[#1f1f1f]"
								>
									Baca Selengkapnya
								</a>
							</div>
						</div>
					</div>
				</article>
			{/each}
		</div>

		<Pagination.Root
			count={posts.length}
			perPage={postsPerPage}
			siblingCount={2}
			bind:page
			class="mt-16 flex w-full items-center justify-center gap-12 md:mt-20 md:gap-12 lg:gap-12"
		>
			{#snippet children({ pages, currentPage })}
				<Pagination.PrevButton
					class="cursor-pointer text-lg font-normal text-secondary transition-colors duration-300 disabled:pointer-events-none disabled:text-secondary/35"
				>
					Back
				</Pagination.PrevButton>

				<div class="flex items-center gap-2">
					{#each pages as pageItem (pageItem.key)}
						{#if pageItem.type === 'ellipsis'}
							<span
								class="flex h-[48px] w-[48px] cursor-pointer items-center justify-center rounded-[21px] bg-[#f7f7f7] text-lg leading-none font-normal text-[#1f1f1f]"
							>
								...
							</span>
						{:else}
							<Pagination.Page
								page={pageItem}
								class={`flex h-[48px] w-[48px] cursor-pointer items-center justify-center rounded-xl text-lg leading-none font-normal transition-all duration-300 ${
									currentPage === pageItem.value
										? 'bg-secondary text-white'
										: 'bg-[#f7f7f7] text-[#1f1f1f] hover:bg-secondary/10'
								}`}
							>
								{pageItem.value}
							</Pagination.Page>
						{/if}
					{/each}
				</div>

				<Pagination.NextButton
					class="cursor-pointer text-lg font-normal text-secondary transition-colors duration-300 disabled:pointer-events-none disabled:text-secondary/35"
				>
					Next
				</Pagination.NextButton>
			{/snippet}
		</Pagination.Root>
	</div>
</section>
