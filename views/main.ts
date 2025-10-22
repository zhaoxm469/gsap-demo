import "tailwindcss";
import { gsap } from "gsap";

// 示例 1: 简单的移动和旋转动画
gsap.to("#box1", {
    // 动画目标：选择 id 为 "box1" 的元素
    ease: "power2.inOut", // 缓动函数：easeInOut 效果
    rotation: 360, // 旋转 360 度
    x: 100, // x 轴移动 100 像素
    duration: 1, // 动画持续时间：1 秒
    opacity: 1, // 不透明度设置为 1
});

// 示例 2: 从某个状态开始的动画
gsap.from("#box2", {
    // 动画目标：选择 id 为 "box2" 的元素
    rotation: -360, // 从旋转 -360 度开始
    x: -100, // 从 x 轴 -100 像素开始
    duration: 1, // 动画持续时间：1 秒
});

// 示例 3: 从一个状态到另一个状态的动画
gsap.fromTo(
    "#box3",
    { x: 0, y: 300 }, // 初始状态：x 轴 -100 像素，y 轴 300 像素
    {
        rotation: 360, // 最终状态：旋转 360 度
        x: 1300, // 最终状态：x 轴 700 像素
        y: 400, // 最终状态：y 轴 80% 视口高度
        duration: 1, // 动画持续时间：1 秒
    }
);

// 示例 4: 链式动画
gsap.to("#box4", {
    x: 200,
    duration: 0.5,
    backgroundColor: "red",
    // 在第一个动画完成后执行第二个动画
    onComplete: () => {
        gsap.to("#box4", {
            y: 100,
            duration: 0.5,
            backgroundColor: "blue",
        });
    },
});

// 示例 5: 延迟动画
gsap.to("#box5", {
    x: 300,
    duration: 1,
    delay: 0.5, // 延迟 0.5 秒执行动画
});

// 示例 6: 循环动画
gsap.to("#box6", {
    x: 400,
    duration: 1,
    repeat: -1, // 无限循环
    yoyo: true, // 往返动画
});

// 示例 7: 暂停和恢复动画
const tween = gsap.to("#box7", { x: 500, duration: 1 });

// 暂停动画
// tween.pause();

// 恢复动画
// tween.resume();

// 示例 8: 缓动函数
gsap.to("#box8", {
    x: 600,
    duration: 1,
    ease: "elastic.out(1, 0.3)", // 弹性缓动函数
});

// 示例 9: 滚动触发动画
// ScrollTrigger.create({
//     trigger: "#box9", // 触发元素：选择 id 为 "box9" 的元素
//     start: "top 80%", // 动画开始位置：元素顶部到达视口 80% 的位置
//     end: "bottom 20%", // 动画结束位置：元素底部到达视口 20% 的位置
//     markers: true, // 显示 markers（调试用）
//     onEnter: () => {
//         gsap.to("#box9", { x: 700, duration: 1 });
//     }, // 进入触发区域时执行的动画
//     onLeaveBack: () => {
//         gsap.to("#box9", { x: 0, duration: 1 });
//     }, // 离开触发区域时执行的动画
// }); 