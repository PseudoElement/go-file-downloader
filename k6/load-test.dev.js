import http from "k6/http";
import { sleep, check } from "k6";

export const options = {
	vus: 1000,
	duration: "15s",
};

export default function () {
	// let res = http.get("http://localhost:8081/api/v1/health/test-json");

	const url = "http://localhost:8081/api/v1/voicechat/create";
	let body = {
		host_name: "bimba",
		max_users: Math.floor(Math.random() * 25),
		room_name: "SinTOL_ROOM_" + Math.random(),
	};
	let res = http.post(url, JSON.stringify(body), {
		headers: { "Content-Type": "application/json" },
	});

	check(res, { "status is 200": (res) => res.status === 200 });
	// sleep(0);
}
