document.addEventListener('DOMContentLoaded', () => {
	document.body.classList.add('loaded');

	const btn = document.querySelector('.button button');
	const caixa = document.querySelector('.caixa');
	const colorName = document.querySelector('.color-name');
	const colorThings = document.querySelector('.color-things');

	function randomHex() {
		return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
	}

	async function getColorFromServer() {
		try {
			const res = await fetch('http://localhost:3000/random-color');
			if (!res.ok) throw new Error('network');
			const data = await res.json();
			return data.color;
		} catch (e) {
			return randomHex();
		}
	}

	function hexToLuminance(hex) {
		const c = hex.replace('#', '');
		const r = parseInt(c.substring(0, 2), 16) / 255;
		const g = parseInt(c.substring(2, 4), 16) / 255;
		const b = parseInt(c.substring(4, 6), 16) / 255;
		const srgb = [r, g, b].map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
		return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
	}

	async function applyRandomColor() {
		const color = await getColorFromServer();
		caixa.style.backgroundColor = color;
		colorName.textContent = color;
		colorThings.textContent = 'Clique na caixa para copiar a cor!';
		const lum = hexToLuminance(color);
		const textColor = lum > 0.5 ? '#000000' : '#ffffff';
		colorName.style.color = textColor;
		colorThings.style.color = textColor;
	}

	async function copyColor() {
		const color = colorName.textContent.trim();
		try {
			await navigator.clipboard.writeText(color);
			colorThings.textContent = `Cor ${color} copiada!`;
			setTimeout(() => {
				colorThings.textContent = 'Clique na caixa para copiar a cor!';
			}, 1500);
		} catch (error) {
			colorThings.textContent = 'Falha ao copiar. Tente de novo.';
			console.error('Clipboard error:', error);
		}
	}

	// inicializa com uma cor
	applyRandomColor();

	btn.addEventListener('click', () => {
		applyRandomColor();
	});

	caixa.addEventListener('click', () => {
		copyColor();
	});
});
