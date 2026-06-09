<script lang="ts">
	import DetailTable from './detail-table.svelte';
	import DOMPurify from 'dompurify';

	let { contentHtml = '' } = $props();

	let defaultContent = `
    <p>
      Layanan colocation data center telah menjadi salah satu pilar utama dalam infrastruktur IT modern bagi berbagai skala bisnis. Secara sederhana, colocation data center adalah sebuah layanan di mana perusahaan dapat menyewa ruang fisik, daya listrik, sistem pendingin, hingga konektivitas jaringan di sebuah fasilitas data center pihak ketiga untuk menempatkan server dan perangkat jaringan milik mereka sendiri.
    </p>
    <p>
      Berbeda dengan cloud hosting di mana Anda menyewa kapasitas komputasi virtual, pada layanan colocation, Anda tetap memiliki kendali penuh atas hardware (server fisik) yang digunakan. Fasilitas data center hanya bertanggung jawab menyediakan lingkungan (environment) yang ideal dan super aman agar server Anda dapat beroperasi tanpa henti selama 24/7.
    </p>
  `;

	let displayContent = $derived(contentHtml || defaultContent);

	// Pindahkan DOMPurify ke sini, gunakan $derived bukan $:
	let safeContent = $derived(DOMPurify.sanitize(displayContent));
</script>

<section class="w-full px-6 py-12 md:px-14">
	<div class="mx-auto max-w-7xl">
		<div class="mx-auto max-w-[780px]">
			<article
				class="prose prose-neutral dark:prose-invert text-foreground/90 max-w-none space-y-6 text-justify text-base leading-8 font-normal"
			>
				{@html safeContent}
			</article>
		</div>

		<DetailTable />
	</div>
</section>
