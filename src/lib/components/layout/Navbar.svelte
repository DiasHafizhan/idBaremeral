<script lang="ts">
	import { Menu, X } from '@lucide/svelte';
	import Button from '../ui/button.svelte';
	import { resolve } from '$app/paths';

	import { page } from '$app/stores';

	let isScrolled = $state(false);
	let isMobileMenuOpen = $state(false);

	const navLinks = [
		{ name: 'Paket', id: 'paket', href: '/#paket' },
		{ name: 'Fitur', id: 'fitur', href: '/#fitur' },
		{ name: 'Rekomendasi', id: 'rekomendasi', href: '/#rekomendasi' },
		{ name: 'Hubungi Kami', id: 'hubungi-kami', href: '/#hubungi-kami' },
		{ name: 'Blog', id: null, href: '/blog' }
	];

	let activeSection = $state('');

	function handleScroll() {
		// Mengubah menjadi putih setelah scroll melewati Hero section (seukuran tinggi layar)
		isScrolled = window.scrollY > window.innerHeight - 80;

		if ($page.url.pathname !== '/') return;

		const sections = ['paket', 'fitur', 'rekomendasi', 'hubungi-kami'];
		let currentSection = activeSection;

		for (const section of sections) {
			const element = document.getElementById(section);
			if (element) {
				const rect = element.getBoundingClientRect();
				if (rect.top <= 250 && rect.bottom >= 250) {
					currentSection = section;
				}
			}
		}

		if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
			currentSection = 'hubungi-kami';
		} else if (window.scrollY < 100) {
			currentSection = '';
		}

		activeSection = currentSection;
	}

	function scrollToSection(e: Event, id: string | null) {
		if (!id) return;
		if ($page.url.pathname !== '/') return; // let default navigation handle it

		const element = document.getElementById(id);
		if (element) {
			e.preventDefault();
			const navbarHeight = 80;
			const y = element.getBoundingClientRect().top + window.scrollY - navbarHeight;
			window.scrollTo({ top: y, behavior: 'smooth' });
			activeSection = id;
			isMobileMenuOpen = false;
		}
	}

	function toggleMenu() {
		isMobileMenuOpen = !isMobileMenuOpen;
	}
</script>

<svelte:window onscroll={handleScroll} />

<!-- Navbar -->
<nav
	class={`transition-colos fixed top-0 left-0 z-50  w-full duration-300  ${
		isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
	}`}
>
	<div
		class="mx-auto flex max-w-7xl items-center justify-between gap-21 px-6 py-6 md:px-14 lg:justify-normal"
	>
		<!-- Logo -->
		<a href={resolve('/')} class="flex items-center">
			<img
				src="/logo/Vector.svg"
				alt="Logo"
				class={`h-10 w-auto transition-all duration-300 ${isScrolled ? 'invert' : ''}`}
			/>
		</a>

		<!-- Desktop Navigation -->
		<div class="hidden items-center space-x-12 md:flex">
			{#each navLinks as link (link.name)}
				<Button
					href={link.href}
					onclick={(e) => scrollToSection(e, link.id)}
					size="fit"
					class={`relative bg-transparent text-sm font-medium whitespace-nowrap transition-colors ${
						isScrolled ? 'text-black hover:text-secondary' : 'text-white hover:text-gray-300'
					}`}
					><span class="relative">
						{link.name}
						{#if ($page.url.pathname === '/' && activeSection === link.id) || (!link.id && $page.url.pathname.startsWith(link.href))}
							<span class="absolute -bottom-2 left-0 h-[2px] w-full bg-secondary" aria-hidden="true"
							></span>
						{/if}
					</span></Button
				>
			{/each}
		</div>

		<!-- Mobile Menu Button -->
		<button
			type="button"
			class="cursor-pointer md:hidden"
			onclick={toggleMenu}
			aria-expanded={isMobileMenuOpen}
		>
			<span class="sr-only">Open main menu</span>
			<Menu class={`h-8 w-8 ${isScrolled ? 'text-black' : 'text-white'}`} />
		</button>
	</div>
</nav>

<!-- Mobile Menu Overlay -->
{#if isMobileMenuOpen}
	<div class="fixed inset-0 z-50 flex flex-col bg-black px-6 py-4">
		<div class="flex items-center justify-between">
			<!-- Logo -->
			<a href={resolve('/')} class="flex items-center" onclick={() => (isMobileMenuOpen = false)}>
				<img src="/logo/Vector.svg" alt="Logo" class="h-10 w-auto" />
			</a>

			<!-- Close Button -->
			<button type="button" class="cursor-pointer text-white" onclick={toggleMenu}>
				<span class="sr-only">Close menu</span>
				<X class="h-8 w-8" />
			</button>
		</div>

		<!-- Mobile Navigation Links -->
		<div class="mt-20 flex flex-col items-center space-y-10">
			{#each navLinks as link (link.name)}
				<Button
					href={link.href}
					onclick={(e) => {
						if (link.id) {
							scrollToSection(e, link.id);
						} else {
							isMobileMenuOpen = false;
						}
					}}
					size="fit"
					class="relative bg-transparent text-lg font-medium whitespace-nowrap text-white transition-colors hover:text-gray-300"
					><span class="relative">
						{link.name}
						{#if ($page.url.pathname === '/' && activeSection === link.id) || (!link.id && $page.url.pathname.startsWith(link.href))}
							<span class="absolute -bottom-2 left-0 h-[2px] w-full bg-secondary" aria-hidden="true"
							></span>
						{/if}
					</span></Button
				>
			{/each}
		</div>
	</div>
{/if}
