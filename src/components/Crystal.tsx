export default function Crystal() {
	let seed = 421;
	const rand = () => {
		seed = (seed * 16807) % 2147483647;
		return seed / 2147483647;
	};
	const pieces = [
		[343, 46, 194, 258, 282, 317, 371, 231],
		[353, 58, 380, 229, 412, 185, 397, 121],
		[180, 269, 219, 401, 271, 330, 232, 287],
		[291, 332, 383, 245, 342, 421, 239, 544],
		[397, 247, 431, 313, 352, 424, 378, 360],
		[282, 349, 228, 415, 232, 517, 251, 457],
		[447, 172, 421, 251, 459, 227, 461, 200],
		[127, 305, 177, 347, 165, 378, 142, 355],
		[170, 191, 212, 166, 197, 210, 178, 218],
		[391, 428, 435, 381, 416, 438, 396, 453],
		[260, 103, 279, 61, 275, 112, 257, 128],
		[172, 455, 200, 473, 206, 506, 187, 485],
	];
	return (
		<svg
			className="crystal"
			viewBox="0 0 600 600"
			role="img"
			aria-label="여러 층으로 분리된 디지털 결정체"
		>
			<defs>
				{[
					["#ecffff", "#51e9f6", "#104951"],
					["#79faff", "#156175", "#07171e"],
					["#031b25", "#0b394b", "#8efffa"],
					["#163546", "#07171f", "#228697"],
					["#226779", "#9affff", "#197689"],
					["#05151c", "#126074", "#042637"],
				].map(([a, b, c], i) => (
					<linearGradient
						id={`glass${i}`}
						key={a}
						x2={i % 2 ? ".9" : ".3"}
						y2="1"
					>
						<stop stopColor={a} />
						<stop offset=".54" stopColor={b} />
						<stop offset="1" stopColor={c} />
					</linearGradient>
				))}
				<radialGradient id="mist">
					<stop stopColor="#1bcddd" stopOpacity=".17" />
					<stop offset="1" stopColor="#048598" stopOpacity="0" />
				</radialGradient>
			</defs>
			<circle cx="300" cy="300" r="300" fill="url(#mist)" />
			<g stroke="#72cdda" fill="none" strokeWidth=".65" opacity=".46">
				<circle cx="300" cy="300" r="227" strokeDasharray="1 5" />
				<circle
					cx="300"
					cy="300"
					r="254"
					strokeDasharray="86 24 1 4 1 27 160 100"
				/>
				<ellipse
					cx="300"
					cy="300"
					rx="298"
					ry="99"
					transform="rotate(-28 300 300)"
				/>
				<path d="M300 0V600M0 300H600" strokeDasharray="4 6" />
				{[65, 535].flatMap((x) =>
					[65, 535].map((y) => (
						<path key={`${x}-${y}`} d={`M${x - 6} ${y}h12m-6 -6v12`} />
					)),
				)}
			</g>
			{Array.from({ length: 560 }, () => {
				const a = rand() * 6.28,
					r = 80 + rand() * 213;
				return (
					<circle
						key={a}
						cx={300 + Math.cos(a) * r}
						cy={300 + Math.sin(a) * r}
						r={rand() ** 4 * 1.7 + 0.25}
						opacity={rand() * 0.88}
						fill="#93ffff"
					/>
				);
			})}
			<g className="float">
				{pieces.map((p, i) => {
					const pts = Array.from({ length: 4 }, (_, j) =>
							p.slice(j * 2, j * 2 + 2),
						),
						x = (p[0] * 2 + p[2] + p[4] + p[6]) / 5,
						y = (p[1] * 2 + p[3] + p[5] + p[7]) / 5;
					return (
						<g key={p.join()}>
							{pts.map(([a, b], j) => {
								const [c, d] = pts[(j + 1) % 4];
								return (
									<g key={[a, b].join()}>
										<polygon
											points={[a, b, c, d, x, y].join(" ")}
											fill={`url(#glass${
												[
													[1, 3, 2, 0],
													[2, 1, 0, 3],
													[0, 3, 2, 1],
													[2, 1, 3, 5],
													[4, 2, 1, 3],
												][i % 5][j]
											})`}
											stroke="#a2fbff"
											strokeWidth=".85"
										/>
										{Array.from({ length: i < 6 ? 38 : 5 }, (_, k) => {
											const t = rand();
											return (
												<path
													key={t}
													d={`M${a} ${b}L${x + (c - x) * t} ${y + (d - y) * t}`}
													stroke={k % 3 ? "#a7ffff" : "#001019"}
													strokeWidth={rand() ** 3 * 2 + 0.24}
													opacity={0.05 + rand() * 0.37}
												/>
											);
										})}
									</g>
								);
							})}
						</g>
					);
				})}
			</g>
			<g fill="#9cb8bd" fontSize="10" letterSpacing="1.1">
				<path
					d="M302 181L190 119H66M364 380L454 468H550"
					stroke="#93cdd2"
					fill="none"
					strokeWidth=".7"
				/>
				<circle cx="302" cy="181" r="3" fill="white" />
				<circle cx="364" cy="380" r="3" fill="white" />
				<text x="66" y="110">
					01 / CORE
				</text>
				<text x="454" y="459">
					02 / SHELL
				</text>
			</g>
		</svg>
	);
}
