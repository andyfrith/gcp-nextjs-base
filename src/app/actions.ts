"use server";

const environments = ["Aquarium", "Zoo", "Orbit", "Desk"];

export async function getEnvironments() {
  return environments;
}

export async function addEnvironment(newEnvironment: string) {
  environments.push(newEnvironment);
  return;
}
