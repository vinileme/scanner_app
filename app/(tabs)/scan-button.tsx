// Dummy screen for the center FAB slot; user never sees this (FAB navigates to /scanner)
import { Redirect } from 'expo-router';

export default function ScanButtonScreen() {
  return <Redirect href="/(tabs)" />;
}
