/*
 * 把设备像素比（devicePixelRatio）写到 <html> 的 --device-pixel-ratio 上，样式里按真实像素排东西时用
 * （详情页大卡片的颗粒：style.css 的 .detail__hero .card__blobs::after）。
 * 浏览器缩放、窗口拖到另一块屏幕上时比例会变，跟着更新。没有脚本时样式按 1 算
 */

function updatePixelRatio() {
	document.documentElement.style.setProperty('--device-pixel-ratio', String(window.devicePixelRatio || 1));
	// matchMedia 只在越过当前这个比例时通知一次，每次都按新的比例重新挂
	matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`).addEventListener('change', updatePixelRatio, { once: true });
}

updatePixelRatio();
