import type { UnitType } from "@/lib/product-unit";

// Tipos do PDV compartilhados entre telas, Server Actions e a cópia local. Só tipos: este módulo
// não pode importar código de servidor, de componentes nem de actions.

// Campos que o terminal usa: vêm do servidor (/admin/pdv) ou da cópia local (/pdv, issue #37)
export interface PdvProduct {
  id: string;
  name: string;
  sku: string | null;
  barcode: string | null;
  salePrice: number;
  unit: UnitType;
  currentStock: number;
  containedProductId?: string | null;
  unitsPerBox?: number | null;
}

export interface PdvCustomer {
  id: string;
  name: string;
  document: string | null;
  phone: string | null;
}

/** Venda concluída, no formato do recibo. */
export interface CompletedSale {
  id: string;
  // Código oficial; nulo no recibo provisório de uma venda do /pdv ainda não sincronizada (#38)
  code: number | null;
  // Código da venda no aparelho (/pdv), que relaciona o recibo provisório ao oficial
  localCode?: string;
  // Situação do recibo provisório (ex.: "PENDENTE DE SINCRONIZAÇÃO")
  pendingLabel?: string;
  total: number;
  discount: number;
  paymentMethod: string;
  // Nulos na 2ª via: valor recebido e troco não ficam gravados na venda
  amountPaid: number | null;
  change: number | null;
  occurredAt: string;
  createdAt: string;
  userName: string;
  customerName: string;
  customerDocument?: string | null;
  items: {
    id: string;
    productId: string;
    productName: string;
    unit: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
  }[];
}
