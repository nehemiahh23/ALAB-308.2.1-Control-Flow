const area = 78.5375
const moderate = area / 2
const high = area * 0.8

function growthPrediction(initial, duration) {
	let amount = initial;

	for (let w = 0; w < duration; w) {
		if (calcSpace(amount) > high) {
			console.log(`pruning ${amount}`)
			managePlanting("prune", amount, high)
		} else if (high >= calcSpace(amount) >= moderate) {
			console.log(`Monitoring ${amount} plants taking up ${calcSpace(amount)}sq m.`)
		} else {
			console.log("planting")
			managePlanting("plant", amount, moderate)
		}

		amount *= 2;
		w++
	}

	return amount;
}

function managePlanting(mode, val, limit) {
	switch (mode) {
		case "prune":
			while (calcSpace(val) > limit) {
				val--
			}
			break;
		case "plant":
			while (calcSpace(val) < limit) {
				val++
			}
			break;
		default:
			throw "Error: Invalid mode";
	}
}

function calcSpace(x) {
	return x * 0.8;
}

// console.log(`Final Amount: ${growthPrediction(20, 1)}`)
// console.log(`Final Amount: ${growthPrediction(20, 2)}`)
console.log(`Final Amount: ${growthPrediction(20, 3)}`)