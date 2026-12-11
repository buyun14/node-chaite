'use strict'
/**
 * buffer-equal-constant-time@1.0.1 的等价替代实现。
 *
 * 原包在模块顶层读取 `require('buffer').SlowBuffer`，而新版 Node.js 已移除该导出，
 * 会在加载时抛出 "Cannot read properties of undefined (reading 'prototype')"。
 * 这里改用 node:crypto 的 timingSafeEqual，行为与原实现保持一致：
 * - 任一方不是 Buffer 返回 false
 * - 长度不同返回 false（不泄漏内容信息）
 * - 否则做常量时间比较
 */
const { timingSafeEqual } = require('node:crypto')

function bufferEq (a, b) {
  if (!Buffer.isBuffer(a) || !Buffer.isBuffer(b)) {
    return false
  }

  if (a.length !== b.length) {
    return false
  }

  return timingSafeEqual(a, b)
}

const origBufEqual = Buffer.prototype.equal

bufferEq.install = function install () {
  Buffer.prototype.equal = function equal (that) {
    return bufferEq(this, that)
  }
}

bufferEq.restore = function restore () {
  Buffer.prototype.equal = origBufEqual
}

module.exports = bufferEq
