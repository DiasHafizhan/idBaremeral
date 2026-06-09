<script lang="ts">
	// Anda bisa menyiapkan variabel state untuk form handling (Svelte 5 Runes)
	let name = $state('');
	let email = $state('');
	let description = $state('');

	// Fungsi submit handler yang nantinya terhubung ke Fetch API / TanStack Query
	function handleSubmit(e: Event) {
		e.preventDefault();
		const payload = { name, email, description };
		console.log('Komentar dikirim:', payload);
		// Taruh logic service createMutation Anda di sini
	}
</script>

<section class="w-full px-6 py-8 md:px-14">
	<div
		class="mx-auto w-full max-w-[780px] rounded-2xl border border-neutral-100 bg-[#F9FAFA] p-8 md:p-10"
	>
		<h2 class="mb-8 text-2xl font-bold tracking-tight text-neutral-900">Buat Komentar</h2>

		<form onsubmit={handleSubmit} class="flex flex-col gap-6">
			<div class="flex flex-col gap-2">
				<label for="name" class="text-sm font-medium text-neutral-600 dark:text-neutral-400">
					Name
				</label>
				<input
					type="text"
					id="name"
					bind:value={name}
					placeholder="Masukkan nama"
					required
					class="w-full rounded-xl border-none bg-[#F5F6F5] px-4 py-3.5 text-sm text-neutral-800 placeholder-neutral-400 transition-all focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
				/>
			</div>

			<div class="flex flex-col gap-2">
				<label for="email" class="text-sm font-medium text-neutral-600 dark:text-neutral-400">
					Email
				</label>
				<input
					type="email"
					id="email"
					bind:value={email}
					placeholder="Masukkan email"
					required
					class="w-full rounded-xl border-none bg-[#F5F6F5] px-4 py-3.5 text-sm text-neutral-800 placeholder-neutral-400 transition-all focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
				/>
			</div>

			<div class="flex flex-col gap-2">
				<label for="description" class="text-sm font-medium text-neutral-600 dark:text-neutral-400">
					Deskripsi
				</label>
				<textarea
					id="description"
					bind:value={description}
					placeholder="Tulis komentar"
					rows="5"
					required
					class="w-full resize-none rounded-xl border-none bg-[#F5F6F5] px-4 py-3.5 text-sm text-neutral-800 placeholder-neutral-400 transition-all focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
				></textarea>
			</div>

			<div class="mt-2 flex w-full justify-end">
				<button
					type="submit"
					class="cursor-pointer rounded-xl bg-[#3472F7] px-6 py-4 text-base font-semibold text-white transition-all hover:bg-blue-600 active:scale-[0.98]"
				>
					Kirim
				</button>
			</div>
		</form>
	</div>
</section>
