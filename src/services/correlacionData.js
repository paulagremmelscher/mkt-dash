// Coeficientes de Pearson calculados sobre los 11 meses con datos (Ene–Nov 2026).
// Ventas/publicidad y leads/ventas coinciden con la planilla CDI; leads/publicidad se calcula solo con meses con datos
// (la planilla incluye Dic con ceros y lo infla a 0.75).
export const CORRELACION = {
  ventasPublicidad: 0.5548,
  leadsPublicidad:  0.2720,
  leadsVentas:      0.0692,
}

export const CORR_SERIES = [
  {mes:'Ene/26', ventas:122102, inversion:2379, leads:589},
  {mes:'Feb/26', ventas:102503, inversion:2406, leads:661},
  {mes:'Mar/26', ventas:110009, inversion:3300, leads:852},
  {mes:'Abr/26', ventas:123539, inversion:3778, leads:885},
  {mes:'May/26', ventas:110430, inversion:3624, leads:862},
  {mes:'Jun/26', ventas:160985, inversion:2865, leads:912},
  {mes:'Jul/26', ventas:154593, inversion:4270, leads:934},
  {mes:'Ago/26', ventas:162300, inversion:5456, leads:865},
  {mes:'Sep/26', ventas:189822, inversion:5212, leads:717},
  {mes:'Oct/26', ventas:154726, inversion:4742, leads:716},
  {mes:'Nov/26', ventas:226190, inversion:3991, leads:779},
]
