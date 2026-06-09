<script lang="ts">
	import { tv, type VariantProps } from 'tailwind-variants';
	import { cn } from '$lib/utils';
	// import Spinner from '$lib/components/ui/spinner/spinner.svelte';
	import type { Component } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	const buttonStyle = tv({
		base: 'inline-flex items-center justify-center font-medium transition-all duration-300 active:scale-95 disabled:cursor-not-allowed disabled:opacity-100',
		variants: {
			variant: {
				primary: 'bg-primary'
			},
			size: {
				fit: 'w-fit',
				full: 'w-full'
			},
			shape: {
				md: 'rounded-sm',
				full: 'rounded-full',
				lg: 'rounded-lg'
			}
		},
		defaultVariants: {
			variant: 'primary',
			size: 'full',
			shape: 'lg'
		}
	});

	type Variant = VariantProps<typeof buttonStyle>;

	interface Props {
		name?: string;
		variant?: Variant['variant'];
		shape?: Variant['shape'];
		size?: Variant['size'];
		isLoading?: boolean;
		class?: string;
		type?: 'submit' | 'button' | 'reset';
		disabled?: boolean;
		iconLeft?: Component;
		iconRight?: Component;
		iconClass?: string;
		href?: string;
		triggerGap?: string;
		onclick?: (event: MouseEvent) => void;
		children?: import('svelte').Snippet;
		[key: string]: unknown;
	}

	let {
		name,
		type = 'button',
		variant = 'primary',
		size = 'full',
		shape = 'lg',
		isLoading = false,
		disabled = false,
		iconLeft: IconLeft,
		iconRight: IconRight,
		iconClass,
		class: className,
		triggerGap = 'gap-2',
		href, // Inisialisasi href
		onclick,
		children,
		...restProps
	}: Props = $props();

	// Fungsi handler untuk navigasi
	function handleClick(event: MouseEvent) {
		if (onclick) {
			onclick(event);
		}
		if (href && !event.defaultPrevented) {
			const isAnchor = href.startsWith('/#') || href.startsWith('#');
			if (isAnchor && window.location.pathname === '/') {
				const id = href.startsWith('/#') ? href.substring(2) : href.substring(1);
				const element = document.getElementById(id);
				if (element) {
					event.preventDefault();
					const y = element.getBoundingClientRect().top + window.scrollY - 80;
					window.scrollTo({ top: y, behavior: 'smooth' });
					return;
				}
			}
			goto(resolve(href as Parameters<typeof resolve>[0]));
		}
	}
</script>

<button
	class={`cursor-pointer ${triggerGap} ${cn(buttonStyle({ variant, size, shape }), className)}`}
	{...restProps}
	onclick={handleClick}
	disabled={isLoading || disabled}
	{type}
>
	{#if isLoading}
		<div class="flex items-center justify-center gap-2">
			<!-- <Spinner class="h-5 w-5" /> -->
			<span>{name}</span>
		</div>
	{:else}
		{#if IconLeft}
			<IconLeft size={18} class={iconClass} />
		{/if}

		{#if children}
			{@render children()}
		{:else}
			{name}
		{/if}

		{#if IconRight}
			<IconRight size={18} class={iconClass} />
		{/if}
	{/if}
</button>
