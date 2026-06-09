<script lang="ts">
	let { children } = $props();
</script>

<section
	class="relative flex min-h-[590px] w-full items-center overflow-hidden px-6 pt-28 pb-20 text-white md:min-h-[640px] md:px-14 lg:min-h-[590px] lg:pt-32"
	style="background: linear-gradient(103deg, #011532 0%, #1F1F1F 100.62%);"
>
	{@render children()}
</section>
