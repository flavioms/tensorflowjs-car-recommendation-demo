// Load TensorFlow.js inside the worker
importScripts("https://cdn.jsdelivr.net/npm/@tensorflow/tfjs");

let model;

const GENDER_TO_NUMBER = {
  male: 0,
  female: 1,
  other: 2
};

const REGION_TO_NUMBER = {
  urban: 0,
  rural: 1
};

const BUDGET_RANGE_TO_NUMBER = {
  low: 0,
  medium: 1,
  high: 2,
  premium: 3
};

const FAKE_DATASET = {
  labels: ["Economy Car", "SUV", "Luxury Car", "Pickup Truck", "Electric Car"],
  samples: [
    { age: 22, gender: "male", region: "urban", budgetRange: "low", label: "Economy Car" },
    { age: 19, gender: "female", region: "urban", budgetRange: "low", label: "Economy Car" },
    { age: 24, gender: "other", region: "rural", budgetRange: "low", label: "Economy Car" },
    { age: 29, gender: "female", region: "urban", budgetRange: "medium", label: "SUV" },
    { age: 31, gender: "male", region: "rural", budgetRange: "medium", label: "SUV" },
    { age: 39, gender: "other", region: "urban", budgetRange: "medium", label: "SUV" },
    { age: 55, gender: "female", region: "urban", budgetRange: "premium", label: "Luxury Car" },
    { age: 58, gender: "male", region: "urban", budgetRange: "premium", label: "Luxury Car" },
    { age: 63, gender: "other", region: "rural", budgetRange: "premium", label: "Luxury Car" },
    { age: 40, gender: "male", region: "rural", budgetRange: "high", label: "Pickup Truck" },
    { age: 44, gender: "female", region: "rural", budgetRange: "high", label: "Pickup Truck" },
    { age: 52, gender: "other", region: "rural", budgetRange: "high", label: "Pickup Truck" },
    { age: 34, gender: "other", region: "urban", budgetRange: "high", label: "Electric Car" },
    { age: 36, gender: "female", region: "urban", budgetRange: "high", label: "Electric Car" },
    { age: 41, gender: "male", region: "urban", budgetRange: "premium", label: "Electric Car" },
    { age: 26, gender: "male", region: "urban", budgetRange: "low", label: "Economy Car" },
    { age: 27, gender: "female", region: "rural", budgetRange: "low", label: "Economy Car" },
    { age: 47, gender: "female", region: "rural", budgetRange: "medium", label: "SUV" },
    { age: 43, gender: "male", region: "urban", budgetRange: "medium", label: "SUV" },
    { age: 61, gender: "female", region: "urban", budgetRange: "premium", label: "Luxury Car" },
    { age: 67, gender: "male", region: "rural", budgetRange: "premium", label: "Luxury Car" },
    { age: 45, gender: "male", region: "rural", budgetRange: "high", label: "Pickup Truck" },
    { age: 49, gender: "female", region: "rural", budgetRange: "high", label: "Pickup Truck" },
    { age: 37, gender: "other", region: "urban", budgetRange: "premium", label: "Electric Car" },
    { age: 32, gender: "other", region: "urban", budgetRange: "medium", label: "Electric Car" },
    { age: 28, gender: "male", region: "urban", budgetRange: "medium", label: "Economy Car" },
    { age: 72, gender: "female", region: "rural", budgetRange: "premium", label: "Luxury Car" }
  ]
};

const LABEL_BY_INDEX = Object.fromEntries(
  FAKE_DATASET.labels.map((label, index) => [index, label])
);

const LABEL_TO_ONE_HOT = Object.fromEntries(
  FAKE_DATASET.labels.map((label, index) => {
    const oneHot = Array(FAKE_DATASET.labels.length).fill(0);
    oneHot[index] = 1;
    return [label, oneHot];
  })
);

function getAgeRange(samples) {
  const ages = samples.map((sample) => sample.age);
  return {
    minAge: Math.min(...ages),
    maxAge: Math.max(...ages)
  };
}

const AGE_RANGE = getAgeRange(FAKE_DATASET.samples);

function normalizeAge(age, minAge, maxAge) {
  if (maxAge === minAge) {
    return 0;
  }

  const normalized = (age - minAge) / (maxAge - minAge);
  return Math.min(1, Math.max(0, normalized));
}

function vectorizeInput({ age, gender, region, budgetRange }) {
  return [
    normalizeAge(age, AGE_RANGE.minAge, AGE_RANGE.maxAge),
    GENDER_TO_NUMBER[gender] ?? GENDER_TO_NUMBER.other,
    REGION_TO_NUMBER[region] ?? REGION_TO_NUMBER.urban,
    BUDGET_RANGE_TO_NUMBER[budgetRange] ?? BUDGET_RANGE_TO_NUMBER.medium
  ];
}

// Create and train a very simple model
async function createModel() {
  model = tf.sequential();

  // Input: [age, gender, region, budgetRange]
  model.add(tf.layers.dense({
    units: 8,
    inputShape: [4],
    activation: "relu"
  }));

  // Output layer: 5 categories
  model.add(tf.layers.dense({
    units: FAKE_DATASET.labels.length,
    activation: "softmax"
  }));

  model.compile({
    optimizer: "adam",
    loss: "categoricalCrossentropy"
  });

  // Fake training data (simulating external source)
  const xs = tf.tensor2d(FAKE_DATASET.samples.map(vectorizeInput));

  const ys = tf.tensor2d(
    FAKE_DATASET.samples.map((sample) => LABEL_TO_ONE_HOT[sample.label])
  );

  // Train model
  await model.fit(xs, ys, { epochs: 100 });
}

// Convert prediction to label
function getLabel(predictionArray) {
  const index = predictionArray.indexOf(Math.max(...predictionArray));
  return LABEL_BY_INDEX[index] ?? "Unknown";
}

// Initialize model once, notify UI when ready
createModel().then(() => {
  self.postMessage({ type: "ready" });
});

// Listen for input from UI
self.onmessage = async (event) => {
  const { age, gender, region, budgetRange } = event.data;

  // Create input tensor
  const input = tf.tensor2d([
    vectorizeInput({ age, gender, region, budgetRange })
  ]);

  // Run prediction
  const prediction = model.predict(input);

  const result = await prediction.data();

  const label = getLabel(Array.from(result));

  // Send result back
  self.postMessage({ type: "prediction", label });
};