import validation from "../../public/case-studies/retail/snowflake-validation.json";

export const RETAIL_VALIDATION = validation;
export const RETAIL_CASE_PATH = "/case-studies/retail-revenue-platform";
export const RETAIL_REPO = "https://github.com/psalkineni-553/retail-revenue-fulfillment-platform";
export const RETAIL_COMMIT = "3af3976a48e680615d4fe84fa3506fcb72197c03";
export const RETAIL_CI = `${RETAIL_REPO}/actions/runs/51241798110`;
export const RETAIL_FILES = `${RETAIL_REPO}/blob/${RETAIL_COMMIT}`;
export const RETAIL_CODE = `with payments as (
  select order_id, sum(amount_cents) as collected_cents
  from {{ ref('stg_payments') }} group by order_id
), refunds as (
  select order_id, sum(amount_cents) as refunded_cents
  from {{ ref('stg_refunds') }} group by order_id
)
select o.*,
  coalesce(p.collected_cents, 0)
    - coalesce(r.refunded_cents, 0) as net_receipts_cents
from {{ ref('stg_orders') }} o
left join payments p on o.order_id = p.order_id
left join refunds r on o.order_id = r.order_id`;
