export type TravelPreference =
  | 'public_transport_preferred'
  | 'car_optional'
  | 'car_acceptable'

export type UserConstraints = {
  maxRentBurdenPercent: number | null
  maxCommuteMinutes: number | null
  travelPreference: TravelPreference | null
}
