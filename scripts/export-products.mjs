/**
 * 从 src/data/products.ts 生成纯 JS 副本 scripts/products-data.mjs，
 * 供 gen-product-pages.mjs 在任意 Node 版本（含 Actions 的 Node 20）import。
 * 单一数据源仍是 products.ts；本脚本只做 TS 类型擦除。
 */
import fs from 'node:fs'
import path from 'node:path'

let src = fs.readFileSync('src/data/products.ts', 'utf8')

// 1) 删除顶部的 type 声明（单行或多行）
src = src.replace(/export type Category =[^\n]*\n/g, '')
src = src.replace(/export type Product = \{[\s\S]*?\n\}\n/g, '')

// 2) 擦除函数参数与返回值类型注解
src = src.replace(/\(p: string\)/g, '(p)')
src = src.replace(/\(image: string\): string/g, '(image)')
src = src.replace(/\(cat: Category\)/g, '(cat)')
src = src.replace(/\(id: string\)/g, '(id)')
src = src.replace(/: Product\[\]/g, '')
src = src.replace(/: Product \| undefined/g, '')
src = src.replace(/: Record<Category, \{[\s\S]*?\}>/g, '')

// 3) 擦除 props 对象里的类型注解（specs: [string,string,string][] 等已在 Product type 中，删掉 type 即可）
//    数据对象本身没有类型注解，除了 category 值，无需处理。

fs.writeFileSync(path.resolve('scripts/products-data.mjs'), src, 'utf8')
console.log('Exported products-data.mjs')
