// Plantillas oficiales de carga: columnas en el orden en que llegan los archivos, cuáles son obligatorias,
// qué va en cada una y un ejemplo. Compras sigue exactamente el archivo "FACTURAS DE COMPRA" (dic 2026).
// La misma definición alimenta: la guía en Cargar datos, la plantilla Excel descargable y la descarga
// "Excel para volver a subir".
import type { TipoHoja } from "./importador";

export type ColPlantilla = { nombre: string; obligatoria?: boolean; campo?: string; que: string; ejemplo: string | number };
export type Plantilla = { hoja: string; descripcion: string; columnas: ColPlantilla[] };

export const PLANTILLAS: Record<TipoHoja, Plantilla> = {
  compras: {
    hoja: "FACTURAS DE COMPRA",
    descripcion: "Una fila por artículo de cada factura de compra o abono. Solo cuentan en el costo los centros de costo Cocina y Bar.",
    columnas: [
      { nombre: "Fecha", obligatoria: true, campo: "fecha", que: "Fecha de la factura", ejemplo: "02/11/2026" },
      { nombre: "Almacén", obligatoria: true, campo: "sede", que: "Sede que compra (nombre corto o completo)", ejemplo: "LAURELES" },
      { nombre: "Serie / Número", campo: "serie", que: "Número del documento", ejemplo: "FC.COCINA / 6253" },
      { nombre: "Tipo Documento", campo: "tipo_documento", que: "Factura compra o Abono factura compra", ejemplo: "Factura compra" },
      { nombre: "Serie/Número Origen", campo: "serie_origen", que: "Factura que afecta un abono (vacío en facturas)", ejemplo: "" },
      { nombre: "Nif", campo: "nif", que: "NIT del proveedor", ejemplo: "901778917-6" },
      { nombre: "Proveedor", campo: "proveedor", que: "Razón social del proveedor", ejemplo: "MARFIL INVESTMENTS S.A.S." },
      { nombre: "Familia", campo: "familia", que: "Familia del artículo", ejemplo: "PESCADOS Y MARISCOS" },
      { nombre: "CC", campo: "centro_costos", que: "Centro de costo: Cocina, Bar, Material de Empaque, Material de Aseo, Utensilios…", ejemplo: "Cocina" },
      { nombre: "Artículo", obligatoria: true, campo: "articulo", que: "Nombre del artículo", ejemplo: "FILETE DE ATUN ENTERO KG" },
      { nombre: "Subartículo", campo: "subarticulo", que: "Unidad o presentación", ejemplo: "KILO" },
      { nombre: "Uds.C", campo: "unidades", que: "Cantidad comprada (negativa en abonos)", ejemplo: 4.08 },
      { nombre: "Valor Unitario Con Impuesto", campo: "valor_unitario", que: "Precio por unidad", ejemplo: 51186.27 },
      { nombre: "Total Neto", obligatoria: true, campo: "total", que: "Valor de la línea (negativo en abonos)", ejemplo: 208840 },
    ],
  },
  ventas: {
    hoja: "VENTAS",
    descripcion: "Una fila por artículo vendido. Se agrupa por día y artículo al guardar; el número de documento sirve para contar facturas y ticket promedio.",
    columnas: [
      { nombre: "Fecha Doc", obligatoria: true, campo: "fecha", que: "Fecha de la venta", ejemplo: "02/11/2026" },
      { nombre: "Establecimiento", obligatoria: true, campo: "sede", que: "Sede que vende", ejemplo: "LAURELES" },
      { nombre: "Serie / Número", campo: "serie", que: "Número de la factura (para ticket promedio)", ejemplo: "FE / 10234" },
      { nombre: "Tipo Documento", campo: "tipo_documento", que: "Factura, nota crédito…", ejemplo: "Factura venta electrónica" },
      { nombre: "Tarifa Venta", campo: "tarifa", que: "Tarifa o canal (salón, Rappi…)", ejemplo: "GENERAL" },
      { nombre: "Familia", campo: "familia", que: "Familia del plato o bebida", ejemplo: "ARROCES" },
      { nombre: "Centro de Costos", campo: "centro_costos", que: "Cocina, Bar, Parking, Otros…", ejemplo: "Cocina" },
      { nombre: "Artículo", obligatoria: true, campo: "articulo", que: "Plato o bebida", ejemplo: "ARROZ CHAUFA" },
      { nombre: "Uds.V", campo: "unidades", que: "Unidades vendidas", ejemplo: 2 },
      { nombre: "Subtotal", campo: "subtotal", que: "Valor antes de descuento", ejemplo: 70000 },
      { nombre: "Importe descuento", campo: "descuento", que: "Descuento de la línea", ejemplo: 0 },
      { nombre: "Base", obligatoria: true, campo: "base", que: "Venta sin impuestos (la que usa el informe)", ejemplo: 64815 },
      { nombre: "Impuestos", campo: "impuestos", que: "Impuesto de la línea", ejemplo: 5185 },
      { nombre: "Neto", campo: "neto", que: "Venta con impuestos", ejemplo: 70000 },
    ],
  },
  inventarios: {
    hoja: "INVENTARIOS",
    descripcion: "Una fila por artículo contado. Cada fecha es un conteo; el del último día del mes es el cierre.",
    columnas: [
      { nombre: "Fecha Doc", obligatoria: true, campo: "fecha", que: "Fecha del conteo", ejemplo: "30/11/2026" },
      { nombre: "Almacén", obligatoria: true, campo: "sede", que: "Sede contada", ejemplo: "LAURELES" },
      { nombre: "Serie / Número", campo: "serie", que: "Número del documento de inventario", ejemplo: "INV / 512" },
      { nombre: "Familia", campo: "familia", que: "Familia del artículo", ejemplo: "PROTEINAS" },
      { nombre: "Subfamilia", campo: "subfamilia", que: "Subfamilia", ejemplo: "RES" },
      { nombre: "Centro de Costos", campo: "centro_costos", que: "Cocina o Bar (lo demás no entra al costo)", ejemplo: "Cocina" },
      { nombre: "Proveedor", campo: "proveedor", que: "Proveedor habitual", ejemplo: "ATLANTIC FS S.A.S." },
      { nombre: "Cód. Barras", campo: "codigo", que: "Código del artículo", ejemplo: "770123" },
      { nombre: "Artículo", obligatoria: true, campo: "articulo", que: "Nombre del artículo", ejemplo: "LOMO DE RES" },
      { nombre: "Subartículo", campo: "subarticulo", que: "Unidad", ejemplo: "KILO" },
      { nombre: "Coste Línea", campo: "costo_unitario", que: "Costo por unidad", ejemplo: 42000 },
      { nombre: "Stock a Fecha", campo: "stock_fecha", que: "Existencia según el sistema", ejemplo: 12.5 },
      { nombre: "Variación Stock", campo: "variacion", que: "Diferencia del conteo", ejemplo: -0.5 },
      { nombre: "Stock Inventario", campo: "stock_inventario", que: "Cantidad contada", ejemplo: 12 },
      { nombre: "Total", obligatoria: true, campo: "total", que: "Valor del inventario de la línea", ejemplo: 504000 },
    ],
  },
  traslados: {
    hoja: "TRASLADOS",
    descripcion: "Una fila por artículo recibido en la sede desde el centro de producción o la planta.",
    columnas: [
      { nombre: "Fecha Doc", obligatoria: true, campo: "fecha", que: "Fecha de recepción", ejemplo: "02/11/2026" },
      { nombre: "Almacén", obligatoria: true, campo: "sede", que: "Sede que recibe", ejemplo: "LAURELES" },
      { nombre: "Serie / Número", campo: "serie", que: "Número del traslado", ejemplo: "RT / 3301" },
      { nombre: "Tipo Documento", campo: "tipo_documento", que: "Recepción traspaso", ejemplo: "Recepción traspaso" },
      { nombre: "Motivo Traspaso", campo: "motivo", que: "Motivo", ejemplo: "Envios Centro de Produccion" },
      { nombre: "Familia", campo: "familia", que: "Familia del artículo", ejemplo: "SUBRECETAS" },
      { nombre: "Centro de Costos", campo: "centro_costos", que: "Cocina o Bar (empaque y aseo no entran al costo)", ejemplo: "Cocina" },
      { nombre: "Artículo", obligatoria: true, campo: "articulo", que: "Artículo trasladado", ejemplo: "SUB. SALSA TERIYAKI" },
      { nombre: "Subartículo", campo: "subarticulo", que: "Unidad", ejemplo: "GRAMO" },
      { nombre: "Variación Stock", campo: "variacion", que: "Cantidad recibida", ejemplo: 5000 },
      { nombre: "Coste Unitario", campo: "costo_unitario", que: "Costo por unidad", ejemplo: 20 },
      { nombre: "Coste Variación", obligatoria: true, campo: "total", que: "Valor de la línea", ejemplo: 100000 },
    ],
  },
  rentabilidad: {
    hoja: "RENTABILIDAD",
    descripcion: "Una fila por plato y tarifa con su ficha de costo (no va por mes).",
    columnas: [
      { nombre: "Grupo Almacén", campo: "grupo", que: "Grupo o marca", ejemplo: "123 WOK" },
      { nombre: "Tarifa Venta", campo: "tarifa", que: "Tarifa", ejemplo: "GENERAL" },
      { nombre: "Familia", campo: "familia", que: "Familia del plato", ejemplo: "ARROCES" },
      { nombre: "Centro de Costos", campo: "centro_costos", que: "Cocina o Bar", ejemplo: "Cocina" },
      { nombre: "Referencia", campo: "referencia", que: "Código del plato", ejemplo: "PL-001" },
      { nombre: "Artículo", obligatoria: true, campo: "articulo", que: "Plato", ejemplo: "ARROZ CHAUFA" },
      { nombre: "Precio", obligatoria: true, campo: "precio", que: "Precio de venta con impuesto", ejemplo: 35000 },
      { nombre: "Impuesto", campo: "impuesto", que: "Impuesto", ejemplo: 2593 },
      { nombre: "Base", campo: "base", que: "Precio sin impuesto", ejemplo: 32407 },
      { nombre: "Coste", obligatoria: true, campo: "coste", que: "Costo de la ficha técnica", ejemplo: 9800 },
    ],
  },
};

/** Baja la plantilla en Excel: hoja de carga con los encabezados en orden, y hoja "Instrucciones" */
export async function descargarPlantillaExcel(tipo: TipoHoja) {
  const XLSX = await import("xlsx");
  const p = PLANTILLAS[tipo];
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet([p.columnas.map((c) => c.nombre)]);
  ws["!cols"] = p.columnas.map((c) => ({ wch: Math.max(12, c.nombre.length + 4) }));
  XLSX.utils.book_append_sheet(wb, ws, p.hoja.slice(0, 31));
  const inst = XLSX.utils.aoa_to_sheet([
    [`Plantilla de ${p.hoja.toLowerCase()} · Informe de Rentabilidad`], [p.descripcion],
    ["Llena la primera hoja desde la fila 2, sin cambiar los encabezados. Puedes guardarla como Excel o como CSV separado por punto y coma."], [],
    ["#", "Columna", "Obligatoria", "Qué va", "Ejemplo"],
    ...p.columnas.map((c, i) => [i + 1, c.nombre, c.obligatoria ? "Sí" : "", c.que, c.ejemplo]),
  ]);
  inst["!cols"] = [{ wch: 4 }, { wch: 28 }, { wch: 11 }, { wch: 60 }, { wch: 30 }];
  XLSX.utils.book_append_sheet(wb, inst, "Instrucciones");
  XLSX.writeFile(wb, `plantilla_${tipo}.xlsx`);
}
