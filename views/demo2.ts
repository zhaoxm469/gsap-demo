import { gsap } from "gsap";

const timeline = gsap.timeline();

// 初始状态设置 (如果 CSS 没有设置)
gsap.set("#box1", {
    x: -200, // 初始位置在屏幕左侧外
    opacity: 0,
    rotation: 0,
    boxShadow: "0px 0px 5px rgba(0,0,0,0.2)"
});

// -----------------------------------------------------------------
// 动画序列开始
// -----------------------------------------------------------------

// A. 登场动画 (Duration: 1.5s)
gsap.to("#box1", {
    duration: 1.5,
    x: 0,
    opacity: 1,
    scale: 1.1, // 略微放大
}, 0) // 🌟 定位参数 0: 确保动画从时间线起点开始

// B. 旋转强调动画 (Duration: 0.8s)
// 目标：让旋转在盒子停下前就开始，制造一种冲刺感。
gsap.to("#box1", {
    duration: 0.8,
    rotation: 5,
    yoyo: true, // 来回播放
    repeat: 1, // 只播放来回一次
}, "-=0.5") // 🌟 定位参数 -=0.5：在 A 动画结束前 0.5s 开始，形成重叠

// C. 颜色特写与重置 (Duration: 1.0s)
// 目标：在旋转完成后（即 B 动画的 1.6s 结束后），立刻开始特写效果。
gsap.to("#box1", {
    duration: 1.0,
    rotation: 0, // 旋转归零
    scale: 1.0, // 缩放归位
    backgroundColor: "red", // 颜色变化
    boxShadow: "0px 0px 20px rgba(255,0,0,0.8)", // 强调阴影
}, 1.6) // 🌟 定位参数 1.6：使用绝对时间，确保特写动画精确对齐到 1.6s 开始

// D. 最终恢复 (Duration: 0.5s)
// 目标：在特写动画 C 结束后，延迟 0.3s 后，恢复到默认颜色。
gsap.to("#box1", {
    duration: 0.5,
    backgroundColor: "#2ecc71", // 恢复绿色
    boxShadow: "0px 0px 5px rgba(0,0,0,0.2)" // 恢复默认阴影
}, "+=0.3"); // 🌟 定位参数 +=0.3：在上一个动画（C）结束后，延迟 0.3s 开始