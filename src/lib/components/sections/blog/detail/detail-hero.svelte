<script lang="ts">
	import BlogHeaderWrapper from '../../../ui/card-hero.svelte';
	import { CaretLeft, User, CalendarBlank } from 'phosphor-svelte';
	import Button from '../../../ui/button.svelte';
	import BlogContent from './blog-content.svelte';

	// Data ini nantinya bisa Anda fetch via API / TanStack Query
	let title = 'Colocation Data Center: Definisi dan Manfaat Bisnis';
	let creator = 'Admin IDBaremetal';
	let createdAt = 'April 9, 2026';

	let blogData = {
		title: 'Colocation Data Center: Definisi dan Manfaat Bisnis',
		creator: 'Admin IDBaremetal',
		createdAt: 'April 9, 2026',
		// Data konten dari API biasanya berbentuk string HTML seperti ini
		content: `
      <p>Layanan colocation data center telah menjadi salah satu pilar utama dalam infrastruktur IT modern bagi berbagai skala bisnis...</p>
      <p>Berbeda dengan cloud hosting di mana Anda menyewa kapasitas komputasi virtual...</p>
    `
	};
</script>

<BlogHeaderWrapper>
	<div class="w-full px-14 py-12">
		<div
			class="mx-auto flex w-full max-w-7xl flex-col-reverse gap-12 md:flex-wrap lg:grid lg:grid-cols-12 lg:items-center"
		>
			<div class="flex flex-col justify-center gap-4 lg:col-span-7">
				<Button
					name="Back"
					iconLeft={CaretLeft}
					href="/blog"
					class="w-fit text-sm font-semibold text-white"
				/>

				<h1
					class="font-montserrat text-3xl leading-[1.2] font-semibold tracking-tight text-white md:text-4xl lg:text-[56px] lg:leading-[1.15]"
				>
					{title}
				</h1>

				<div class="flex flex-wrap items-center gap-8">
					<div class="flex flex-col gap-2">
						<span class="text-xs font-normal tracking-wider text-white/40 uppercase">Creator</span>
						<div class="flex items-center gap-2 text-sm font-normal text-white/90">
							<User size={18} class="text-white/60" />
							{creator}
						</div>
					</div>

					<div class="flex flex-col gap-2">
						<span class="text-xs font-normal tracking-wider text-white/40 uppercase"
							>Created at</span
						>
						<div class="flex items-center gap-2 text-sm font-normal text-white/90">
							<CalendarBlank size={18} class="text-white/60" />
							{createdAt}
						</div>
					</div>
				</div>
			</div>

			<div class="flex w-full justify-center lg:col-span-5 lg:justify-end">
				<div
					class="aspect-square w-full max-w-[480px] overflow-hidden rounded-2xl bg-[#D9D9D9] shadow-black"
				>
					<img
						src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
						alt=""
						class="h-full w-full object-cover"
					/>
				</div>
			</div>
		</div>
	</div>
</BlogHeaderWrapper>

<BlogContent contentHtml={blogData.content} />
