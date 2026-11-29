const NAMES = ["中微子","氢","氦","锂","铍","硼","碳","氮","氧","氟","氖"]
function getAchievementCount() {
    if (!player || !player.a || !player.a.achievements) return 0;
    let count = player.a.achievements.filter(id => id !== '17').length;
    if (hasMilestone('c', 17)) count = count + upgradeEffect('p',123).toNumber();
    if (hasUpgrade('p', 123)) count = count + upgradeEffect('p',124).toNumber();
    if (hasUpgrade('p', 124)) count = count + getBuyableAmount('p',21).add(1).toNumber();
    if (hasUpgrade('h', 55)) count = count * count;
    if (player.o && player.o.balloon instanceof Decimal
        && typeof layers !== 'undefined' && layers.o && typeof layers.o.oxygenBalloonEffect === 'function') {
        count = count * layers.o.oxygenBalloonEffect().toNumber();
    }
    return count;
}
function tooltipLabel(layer) {

    let done = false;
    if (layer === 'h')       done = fluorineHydrogenCompleted();
    else if (layer === 'li') done = fluorineLithiumCompleted();
    else if (layer === 'be') done = fluorineBerylliumCompleted();
    else if (layer === 'b') done = fluorineBoronCompleted();
    else if (layer === 'c')  done = fluorineCarbonCompleted();
    else if (layer === 'n')  done = fluorineNitrogenCompleted();
    else if (layer === 'o')  done = fluorineOxygenCompleted();
    else if (layer === 'f')  done = fluorineFluorineCompleted();
    else if (layer === 'he')  done = fluorineHeliumCompleted();

    return done ? ' 氟化' : '';
}
function makeFluorinePrestigeButtonText(isFluorinated) {
    return function () {
        const layer = this.layer;
        const flTag = isFluorinated()
            ? ' 氟化 '
            : '';

        if (tmp[layer].type == "normal") {
            const prefix = player[layer].points.lt(1e3)
                ? (tmp[layer].resetDescription !== undefined ? tmp[layer].resetDescription : "重置可得： ")
                : "";
            const suffix = (tmp[layer].resetGain.lt(100) && player[layer].points.lt(1e3))
                ? `<br><br>下一个需要 ${(tmp[layer].roundUpCost ? formatWhole(tmp[layer].nextAt) : format(tmp[layer].nextAt))} ${tmp[layer].baseResource}`
                : "";
            return `${prefix}+<b>${formatWhole(tmp[layer].resetGain)}</b>${flTag} ${tmp[layer].resource} ${suffix}`;
        }

        if (tmp[layer].type == "static") {
            const prefix = tmp[layer].resetDescription !== undefined ? tmp[layer].resetDescription : "重置可得 ";
            const lead = player[layer].points.lt(30)
                ? (tmp[layer].baseAmount.gte(tmp[layer].nextAt)
                    && (tmp[layer].canBuyMax !== undefined)
                    && tmp[layer].canBuyMax ? "下一个:" : "需要:")
                : "";
            return `${prefix}+<b>${formatWhole(tmp[layer].resetGain)}</b>${flTag} ${tmp[layer].resource}<br><br>${lead} ${formatWhole(tmp[layer].baseAmount)} / ${(tmp[layer].roundUpCost ? formatWhole(tmp[layer].nextAtDisp) : format(tmp[layer].nextAtDisp))} ${tmp[layer].baseResource}`;
        }

        return "";
    };
}
function inFluorineChallenge() {
    return player && player.f && player.f.activeChallenge;
}
function fluorineHydrogenCompleted() {
    return typeof hasChallenge === 'function' && hasChallenge('f', 11);
}
function fluorineLithiumCompleted() {
    return typeof hasChallenge === 'function' && hasChallenge('f', 12);
}
function lithiumDisabled() {    
    return player && player.f && (player.f.activeChallenge == 12 || player.f.activeChallenge == 13 || player.f.activeChallenge == 21 || player.f.activeChallenge == 22 || player.f.activeChallenge == 23 || player.f.activeChallenge == 31 || player.f.activeChallenge == 32 || player.f.activeChallenge == 33);
}
function balloonGainMult() {
    return fluorineHydrogenCompleted() ? 2 : 1;
}
function fluorineBerylliumCompleted() {
    return typeof hasChallenge === 'function' && hasChallenge('f', 13);
}
function berylliumDisabled() {
    return player && player.f && (player.f.activeChallenge == 13 || player.f.activeChallenge == 21 || player.f.activeChallenge == 22 || player.f.activeChallenge == 23 || player.f.activeChallenge == 31 || player.f.activeChallenge == 32 || player.f.activeChallenge == 33);
}
function fluorineBoronCompleted() {
    return typeof hasChallenge === 'function' && hasChallenge('f', 21);
}
function boronDisabled() {
    return player && player.f && (player.f.activeChallenge == 21 || player.f.activeChallenge == 22 || player.f.activeChallenge == 23 || player.f.activeChallenge == 31 || player.f.activeChallenge == 32 || player.f.activeChallenge == 33);
}
function fluorineCarbonCompleted() {
    return typeof hasChallenge === 'function' && hasChallenge('f', 22);
}
function carbonDisabled() {
    return player && player.f && (player.f.activeChallenge == 22 || player.f.activeChallenge == 23 || player.f.activeChallenge == 31 || player.f.activeChallenge == 32 || player.f.activeChallenge == 33);
}
function fluorineNitrogenCompleted() {
    return typeof hasChallenge === 'function' && hasChallenge('f', 23);
}
function fluorineOxygenCompleted() {
    return typeof hasChallenge === 'function' && hasChallenge('f', 31);
}
function fluorineFluorineCompleted() {
    return typeof hasChallenge === 'function' && hasChallenge('f', 32);
}
function fluorineHeliumCompleted() {
    return typeof hasChallenge === 'function' && hasChallenge('f', 33);
}
function freeAmmoniaTier() {
    if (!hasMilestone("h", 7)) return 0;
    if (!player || !player.ne || !(player.ne.balloon instanceof Decimal)) return 0;
    return Math.floor(player.ne.balloon.toNumber());
}

function totalAmmoniaTier() {
    if (!player || !player.n) return 0;
    return player.n.ammoniaTier + freeAmmoniaTier();
}
addLayer("p", {
    name: "p",
    symbol: "P",
    position: 3,
    startData() { return {
        unlocked: true,
        points: one,
        buyableAutobuy: true,
        electrons: zero,
        photons: zero, 
        balance: 0.5, 
        waves: zero, 
        radiation: zero, 
        gluonForce: zero
    }},
    resource: "中微子",
    color: "#FFFFFF",
    type: "none",
    row: "side",
    layerShown(){return true},
    hotkeys: [
        {
            key: "shift+p",
            description: "Shift+P: 暂停/继续游戏",
            onPress: function() {
                if (typeof player === 'undefined' || !player || typeof tmp === 'undefined') return;
                if (!tmp.p || !tmp.p.layerShown) return;
                player.paused = !player.paused;
                if (player.paused) {
                    doPopup("info", "游戏已暂停", "⏸", 2, "#ffaa00");
                } else {
                    doPopup("info", "游戏已恢复", "▶", 2, "#00ff00");
                }
            }
        },
    ],
    upgrades:{       
        11:{
            title:"元神，启动！",
            description:"开始生产中微子。",
            effect(){
                let effect = one
                if(hasUpgrade("p",31)) effect = effect.mul(upgradeEffect("p",31))
                return effect
            },
            effectDisplay(){return "+"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            unlocked: true,
        },
        12:{
            title:"加速生产 I",
            description:"获得 1 中微子获取加成。",
            effect(){
                let effect = one
                if(hasUpgrade("p",62)) effect = effect.mul(upgradeEffect("p",62))
                if(hasUpgrade("p",33)) effect = effect.mul(upgradeEffect("p",33))
                if(hasUpgrade("p",31)) effect = effect.mul(upgradeEffect("p",31))
                return effect
            },
            effectDisplay(){return "+"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: ten,
            unlocked(){return hasUpgrade("p",11)||hasUpgrade("p",[this.id])},
        },
        13:{
            title:"加速生产 II",
            description:"翻倍中微子获取。",
            effect(){
                let effect = two
                if(hasUpgrade("p",62)) effect = effect.mul(upgradeEffect("p",62))
                if(hasUpgrade("p",33)) effect = effect.mul(upgradeEffect("p",33))
                if(hasUpgrade("p",31)) effect = effect.mul(upgradeEffect("p",31))
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(20),
            unlocked(){return hasUpgrade("p",12)||hasUpgrade("p",[this.id])},
        },
        14:{
            title:"加速生产 III",
            description:"翻三倍中微子获取。",
            effect(){
                let effect = three
                if(hasUpgrade("p",62)) effect = effect.mul(upgradeEffect("p",62))
                if(hasUpgrade("p",33)) effect = effect.mul(upgradeEffect("p",33))
                if(hasUpgrade("p",31)) effect = effect.mul(upgradeEffect("p",31))
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(100),
            unlocked(){return hasUpgrade("p",13)||hasUpgrade("p",[this.id])},
        },
        15:{
            title:"粒子超速器",
            description:"改进 粒子加速器|原初 的效果。",
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(200),
            unlocked(){return hasUpgrade("p",14)||hasUpgrade("p",[this.id])},
        },
        16:{
            title:"人造中微子",
            description:"中微子加成自身，第二次。",
            effect(){
                let effect = player.points.add(1).log2().add(1).log2().add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(1e13),
            unlocked(){return hasUpgrade("h",28)||hasUpgrade("p",[this.id])},
        },
        17:{
            title:"加速生产 XI",
            description:"氢能加成中微子。",
            effect(){
                let effect = player.h.power.add(1).log2().add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(3e13),
            unlocked(){return hasUpgrade("h",28)||hasUpgrade("p",[this.id])},
        },
        18:{
            title:"镀金 I",
            description:"镀金第一行成就以加强这些成就的效果，并解锁新的强相互作用力升级。",
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(6e13),
            unlocked(){return hasUpgrade("h",28)||hasUpgrade("p",[this.id])},
        },
        21:{
            title:"粒子加速器",
            description:"解锁一个粒子加速器。",
            effect(){
                let effect = one
                if(hasUpgrade("p",62)) effect = effect.mul(upgradeEffect("p",62))
                if(hasUpgrade("p",31)) effect = effect.mul(upgradeEffect("p",31))
                return effect
            },
            effectDisplay(){return "+"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(30),
            unlocked(){return hasUpgrade("p",13)||hasUpgrade("p",[this.id])},
        },
        22:{
            title:"粒子加强器",
            description:"加成 粒子加速器|原初 上限。",
            effect(){
                let effect = ten
                if(hasUpgrade("p",31)) effect = effect.mul(upgradeEffect("p",31))
                if(hasUpgrade("p",42)) effect = effect.mul(upgradeEffect("p",42))
                effect = effect.floor()
                return effect
            },
            effectDisplay(){return "+"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(300),
            unlocked(){return hasUpgrade("p",21)||hasUpgrade("p",[this.id])},
        },
        23:{
            title:"高能中微子",
            description:"中微子加成自身。",
            effect(){
                let effect = player.points.add(1).log(10).add(1)
                if(hasUpgrade("h",23)) effect = player.points.add(1).log(6).add(1)
                if(hasUpgrade("he",22)) effect = player.points.add(1).log(2).add(1)
                if(hasUpgrade("p",31)) effect = effect.mul(upgradeEffect("p",31))
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(100000),
            unlocked(){return hasUpgrade("p",22)||hasUpgrade("p",[this.id])},
        },
        24:{
            title:"核子加速器",
            description:"氢加成中微子。",
            effect(){
                let effect = player.h.points.add(1.8).log(3)
                if(hasUpgrade("p",31)) effect = effect.mul(upgradeEffect("p",31))
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(300000),
            unlocked(){return hasUpgrade("h",12)||hasUpgrade("p",[this.id])},
        },
        25:{
            title:"平行粒子加强器",
            description:"加成 粒子加速器|桁架 上限 10。",
            effect(){
                let effect = n(10)
                if(hasUpgrade("p",31)) effect = effect.mul(upgradeEffect("p",31))
                return effect
            },
            effectDisplay(){return "+"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(9e15),
            unlocked(){return hasUpgrade("he",21)||hasUpgrade("p",[this.id])},
        },
        31:{
            title:"美塔领域",
            description:"翻倍前两行所有升级效果。",
            effect(){
                let effect = two
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(1000),
            unlocked(){return hasUpgrade("p",22)||hasUpgrade("p",[this.id])},
        },
        32:{
            title:"加速生产 IIII",
            description:"翻四倍中微子获取。",
            effect(){
                let effect = n(4)
                if(hasUpgrade("p",33)) effect = effect.mul(upgradeEffect("p",33))
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(10000000),
            unlocked(){return hasUpgrade("h",12)||hasUpgrade("p",[this.id])},
        },
        33:{
            title:"加速生产 VI",
            description:"翻倍先前所有加速生产系列升级的效果。",
            effect(){
                let effect = n(2)
                if(hasUpgrade("p",62)) effect = effect.mul(upgradeEffect("p",62))
                return effect
            },
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(300000000),
            unlocked(){return hasUpgrade("h",13)||hasUpgrade("p",[this.id])},
        },
        34:{
            title:"加速生产 VII",
            description:"翻六倍中微子获取。",
            effect(){
                let effect = n(6)
                if(hasUpgrade("p",62)) effect = effect.mul(upgradeEffect("p",62))
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(3.14e16),
            unlocked(){return hasUpgrade("p",25)||hasUpgrade("p",[this.id])},
        },
        35:{
            title:"粒子超越器",
            description:"优化 粒子究速器 的公式。",
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(3e22),
            unlocked(){return hasUpgrade("p",34)||hasUpgrade("p",[this.id])},
        },
        41:{
            title:"加速生产 V",
            description:"翻五倍中微子获取。",
            effect(){
                let effect = five
                if(hasUpgrade("p",62)) effect = effect.mul(upgradeEffect("p",62))
                if(hasUpgrade("p",33)) effect = effect.mul(upgradeEffect("p",33))
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(30000000),
            unlocked(){return hasUpgrade("h",12)||hasUpgrade("p",[this.id])},
        },
        42:{
            title:"粒子超强器",
            description:" 中微子加成 粒子加强器 效果。",
            effect(){
                let effect = player.points.add(1).log(100).root(3)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(3e9),
            unlocked(){return hasUpgrade("h",13)||hasUpgrade("p",[this.id])},
            
        },
        43:{
            title:"氦量粒子",
            description:"氦加成中微子。",
            effect(){
                let a = n(1.34).pow(player.he.points.root(2))
                if(a.gte(50)&&!hasUpgrade('p',76)) a = a.sub(40).log(10).mul(50)
                return a
            },
            effectDisplay(){return "x"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(3e38),
            unlocked(){return hasMilestone("li",11)||hasUpgrade("p",[this.id])},
        },
        44:{
            title:"粒子降温",
            description:" 中微子加成温度点。",
            effect(){
                let effect = two
                if(!hasUpgrade("he",13)) effect = effect.pow(player.points.add(1).log(10).root(2))
                if(hasUpgrade("he",13)) effect = effect.pow(player.points.add(1).log(10).add(1))
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(3.9e39),
            unlocked(){return hasUpgrade("p",43)||hasUpgrade("p",[this.id])},
        },
        45:{ 
            title:"粒子究强器",
            description:"加成 粒子加速器|原初 & 粒子加速器|桁架 上限 50。",
            effect(){
                let effect = n(50)
                return effect
            },
            effectDisplay(){return "+"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(4e40),
            unlocked(){return hasUpgrade("p",44)||hasUpgrade("p",[this.id])},
        },
        51:{
            title:"粒子究速器",
            description:" 氢加成 粒子加速器|桁架 效果。",
            effect(){
                let effect = player.h.points.add(1).log(10).add(1).root(2).add(1)
                if(hasUpgrade("p",35)) effect = player.h.points.add(1).log(8).add(1).root(1.8).add(1)
                if(hasUpgrade("p",86)) effect = player.h.points.add(1).log(2).add(1)
                return effect
            },
            effectDisplay(){return "+"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(3e10),
            unlocked(){return hasUpgrade("h",13)||hasUpgrade("p",[this.id])},
        },
        52:{
            title:"加速生产 VIIII",
            description:" 锂加成氢。",
            effect(){
                let effect = player.li.points.root(4).add(1)
                if(hasUpgrade("p",62)) effect = effect.mul(upgradeEffect("p",62))
                if(effect.gte(10)&&!hasUpgrade("p",68)) effect = effect.root(8).add(10)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(4e42),
            unlocked(){return hasUpgrade("p",45)||hasUpgrade("p",[this.id])}
        },
        53:{
            title:"冷却机器",
            description:"自动获取冷却时的 10000% 温度点 /s。",
            effect(){
                let effect = n(100)
                return effect
            },
            effectDisplay(){return format(this.effect().mul(100)) + "%"},
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(4e44),
            unlocked() {return hasUpgrade("p",52)||hasUpgrade("p",[this.id])}
        },
        54:{
            title:"人外有人",
            description:"解锁第三个粒子加速器，且自动购买前两个粒子加速器，并让这两个粒子加速器不再有上限。",
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(9e90),
            unlocked() {return hasUpgrade("he",13)||hasUpgrade("p",[this.id])}
        },
        55:{
            title:"天外有天",
            description:"解锁新的子标签页。",
            currencyDisplayName:"中微子",
            currencyInternalName:"points",
            cost: new Decimal(9.99e99),
            unlocked() {return hasUpgrade("p",54)||hasUpgrade("p",[this.id])}
        },
        61: {
            title: "电子加速",
            description: "电子加成中微子。",
            effect() {
                if (hasUpgrade("li", 101)) {
                    return player.p.electrons.add(2);
                } else {
                    return player.p.electrons.add(1).log2().add(1);
                }
            },
            effectDisplay() { return "x" + format(this.effect()); },
            cost: new Decimal(100),
            currencyDisplayName: "电子",
            currencyInternalName: "electrons",
            currencyLayer: "p",
            unlocked() { return player.p.electrons.gte(10)||hasUpgrade("p",[this.id]); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        62: {
            title: "加速生产 X",
            description: "铍加成先前所有加速生产系列升级的效果。",
            effect() {
                let eff = player.be.points.add(1).log2().add(1).log2().add(1);
                return eff;
            },
            effectDisplay() { return "x" + format(this.effect()); },
            cost: new Decimal(200),
            currencyDisplayName: "电子",
            currencyInternalName: "electrons",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p",61); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        63: {
            title: "电子加速 II",
            description: "电子加成氢。",
            effect() {
                if (hasUpgrade("li", 101)) {
                    return player.p.electrons.add(1).log2().add(1);
                } else {
                    return player.p.electrons.add(1).ln().add(1);
                }
            },
            effectDisplay() { return "x" + format(this.effect()); },
            cost: new Decimal(300),
            currencyDisplayName: "电子",
            currencyInternalName: "electrons",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p",62); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        64: {
            title: "协同放置",
            description: "铍大幅降低氦的价格。",
            effect() {
                let eff = player.be.points.add(1).pow(0.9).add(1);
                return eff;
            },
            effectDisplay() { return "/" + format(this.effect()); },
            cost: new Decimal(400),
            currencyDisplayName: "电子",
            currencyInternalName: "electrons",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p",63); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        65: {
            title: "超越计划",
            description: "解锁转生宝石。",
            cost: new Decimal(5000),
            currencyDisplayName: "电子",
            currencyInternalName: "electrons",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p",64); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        66: {
            title: "另请高人",
            description: "移除 粒子加速器|相织 的上限。",
            cost: new Decimal(1e17),
            currencyDisplayName: "电子",
            currencyInternalName: "electrons",
            currencyLayer: "p",
            unlocked() { return hasMilestone("c",1); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        67: {
            title: "高人请来了",
            description: "解锁 粒子加速器|核心。",
            cost: new Decimal(3e17),
            currencyDisplayName: "电子",
            currencyInternalName: "electrons",
            currencyLayer: "p",
            unlocked() { return hasMilestone("c",1); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        68: {
            title: "进一步的突破......",
            description: "移除 加速生产 VIIII 的软上限。",
            cost: new Decimal(6e17),
            currencyDisplayName: "电子",
            currencyInternalName: "electrons",
            currencyLayer: "p",
            unlocked() { return hasMilestone("c",1); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        71: {
            title: "能量究大",
            description: "电子加成自身。",
            effect() {
                let eff = player.p.electrons.add(1).log10().add(1);
                return eff;
            },
            effectDisplay() { return "x" + format(this.effect()); },
            cost: new Decimal(10000),
            currencyDisplayName: "电子",
            currencyInternalName: "electrons",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("li",71); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        72: {
            title: "稳定粒子",
            description: "电子降低氦价格。",
            effect() {
                let exp = hasUpgrade("li",152) ? 10 : 0.9;
                let eff = player.p.electrons.add(1).pow(exp).add(1);
                return eff;
            },
            effectDisplay() { return "/" + format(this.effect()); },
            cost: new Decimal(20000),
            currencyDisplayName: "电子",
            currencyInternalName: "electrons",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p",71); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        73: {
            title: "导电金属",
            description: "电子降低锂价格。",
            effect() {
                let exp = hasUpgrade("li",152) ? 5 : 0.8;
                let eff = player.p.electrons.add(1).pow(exp).add(1);
                return eff;
            },
            effectDisplay() { return "/" + format(this.effect()); },
            cost: new Decimal(40000),
            currencyDisplayName: "电子",
            currencyInternalName: "electrons",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p",72); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        74: {
            title: "阿尔法解放",
            description: "取消 氦-4 的上限。",
            cost: new Decimal(70000),
            currencyDisplayName: "电子",
            currencyInternalName: "electrons",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p",73); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        75: {
            title: "又一次吗......",
            description: "铍较大幅降低锂的价格，并解锁新的转生宝石升级。",
            effect() {
                let eff = player.be.points.add(1).pow(0.8).add(1);
                return eff;
            },
            effectDisplay() { return "/" + format(this.effect()); },
            cost: new Decimal(100000),
            currencyDisplayName: "电子",
            currencyInternalName: "electrons",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p",74); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        76: {
            title: "为什么不继续呢......",
            description: "移除 氦量粒子 的软上限。",
            cost: new Decimal(2e18),
            currencyDisplayName: "电子",
            currencyInternalName: "electrons",
            currencyLayer: "p",
            unlocked() { return hasMilestone("c",7); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        77: {
            title: "这是值得的......",
            description: "进一步优化后四种硼烷的公式。",
            cost: new Decimal(3e18),
            currencyDisplayName: "电子",
            currencyInternalName: "electrons",
            currencyLayer: "p",
            unlocked() { return hasMilestone("c",7); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        78: {
            title: "本应如此",
            description: "电子增益电能上限。",
            cost: new Decimal(5e20),
            currencyDisplayName: "电子",
            currencyInternalName: "electrons",
            currencyLayer: "p",
            effect() {
                let eff =player.p.electrons.add(1);
                if (hasUpgrade("li",141)) eff = eff.pow(player.p.electrons.add(1).log2().add(1).log2().add(1))
                return eff;
            },
            effectDisplay() { return "x" + format(this.effect()); },
            unlocked() { return hasMilestone("c",7); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        81: {
            title: "光学",
            description: "解锁光研究点。",
            cost: new Decimal(1000),
            currencyDisplayName: "光波",
            currencyInternalName: "waves",
            currencyLayer: "p",
            unlocked() { return player.p.waves.gte(10)||hasUpgrade("p",[this.id]); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7FFFFF'};
                } else {
                    return {};
                }
            }
        },
        82: {
            title: "光伏发电",
            description: "自动购买 电容增幅，并让 电容增幅 不再有上限。",
            cost: new Decimal(2000),
            currencyDisplayName: "光波",
            currencyInternalName: "waves",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p",81); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7FFFFF'};
                } else {
                    return {};
                }
            }
        },
        83: {
            title: "光粒打击",
            description: "优化转生的公式，并解锁新层级。",
            cost: new Decimal(100),
            currencyDisplayName: "光子",
            currencyInternalName: "photons",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p",82)&&hasUpgrade("p",84); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFFF7F'};
                } else {
                    return {};
                }
            }
        },
        84: {
            title: "陨生说",
            description: "自动点击者的数量加成电能上限，且自动购买 自动点击者，并让 自动点击者 不再有上限。",
            cost: new Decimal(2000),
            currencyDisplayName: "放射性",
            currencyInternalName: "radiation",
            currencyLayer: "p",
            effect(){
                let effect = getBuyableAmount("c",11).add(1).log(2).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked() { return hasUpgrade("p",85); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF7F7F'};
                } else {
                    return {};
                }
            }
        },
        85: {
            title: "消辐宁",
            description: "优化氚的公式。",
            cost: new Decimal(1000),
            currencyDisplayName: "放射性",
            currencyInternalName: "radiation",
            currencyLayer: "p",
            unlocked() { return player.p.radiation.gte(10)||hasUpgrade("p",[this.id]); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF7F7F'};
                } else {
                    return {};
                }
            }
        },
        86: {
            title: "储氢",
            description: "优化 粒子究强器 的公式。",
            cost: new Decimal(20000000),
            currencyDisplayName: "光波",
            currencyInternalName: "waves",
            currencyLayer: "p",
            unlocked() { return hasMilestone("c",9); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7FFFFF'};
                } else {
                    return {};
                }
            }
        },
        87: {
            title: "要继续加速吗？",
            description: "光子加成电子获取。",
            cost: new Decimal(50000),
            currencyDisplayName: "光子",
            currencyInternalName: "photons",
            currencyLayer: "p",
            effect(){
                let effect = player.p.photons.add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked() { return hasUpgrade("p",86)&&hasUpgrade("p",88); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFFF7F'};
                } else {
                    return {};
                }
            }
        },
        88: {
            title: "年代测量",
            description: "放射性降低自动点击者价格。",
            cost: new Decimal(20000000),
            currencyDisplayName: "放射性",
            currencyInternalName: "radiation",
            currencyLayer: "p",
            effect(){
                let effect = player.p.radiation.add(1)
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            unlocked() { return hasMilestone("c",9); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF7F7F'};
                } else {
                    return {};
                }
            }
        },
        91: {
            title: "波粒二象性",
            description: "平衡值越靠近1获得的光波数量越多，最多翻 2 倍。",
            cost: new Decimal(300000),
            currencyDisplayName: "光波",
            currencyInternalName: "waves",
            currencyLayer: "p",
            unlocked() { return hasMilestone("n",7); },
            effect() {
                let bal = player.p.balance;
                return new Decimal(1 + (1 - Math.abs(bal - 1)));
            },
            effectDisplay() { return "x" + format(this.effect()); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7FFFFF'};
                } else {
                    return {};
                }
            }
        },
        92: {
            title: "光波光子",
            description: "光波加成光子转化基础。",
            cost: new Decimal(700000),
            currencyDisplayName: "光波",
            currencyInternalName: "waves",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p",91); },
            effect() {
                return player.p.waves.add(1)
            },
            effectDisplay() { return "x" + format(this.effect()); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7FFFFF'};
                } else {
                    return {};
                }
            }
        },
        93: {
            title: "‌✝升天‌✝",
            description: "优化光子的公式，并解锁新的锂升级。",
            cost: new Decimal(2000),
            currencyDisplayName: "光子",
            currencyInternalName: "photons",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p",92)&&hasUpgrade("p",94); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFFF7F'};
                } else {
                    return {};
                }
            }
        },
        94: {
            title: "放射光子",
            description: "放射性加成光子转化基础。",
            cost: new Decimal(700000),
            currencyDisplayName: "放射性",
            currencyInternalName: "radiation",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p",95); },
            effect() {
                return player.p.radiation.add(1)
            },
            effectDisplay() { return "x" + format(this.effect()); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF7F7F'};
                } else {
                    return {};
                }
            }
        },
        95: {
            title: "衰变",
            description: "平衡值越靠近 0 获得的放射性数量越多，最多翻 2 倍。",
            cost: new Decimal(300000),
            currencyDisplayName: "放射性",
            currencyInternalName: "radiation",
            currencyLayer: "p",
            unlocked() { return hasMilestone("n",7); },
            effect() {
                let bal = player.p.balance;
                return new Decimal(1 + (1 - Math.abs(bal - 0)));
            },
            effectDisplay() { return "x" + format(this.effect()); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF7F7F'};
                } else {
                    return {};
                }
            }
        },
        96: {
            title: "净化",
            description: "中微子降低硼价格。",
            cost: new Decimal(100000000),
            currencyDisplayName: "光波",
            currencyInternalName: "waves",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("o",14); },
            effect() {
                return player.points.add(1)
            },
            effectDisplay() { return "/" + format(this.effect()); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7FFFFF'};
                } else {
                    return {};
                }
            }
        },
        97: {
            title: "光子的中点",
            description: "自动获取转化时的 100% 光子 /s，并让光子和硼加成温度点。",
            cost: new Decimal(2e10),
            currencyDisplayName: "光子",
            currencyInternalName: "photons",
            currencyLayer: "p",
            effect(){
                let effect = player.p.photons.pow(player.b.points).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked() { return hasUpgrade("p",96)&&hasUpgrade("p",98); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFFF7F'};
                } else {
                    return {};
                }
            }
        },
        98: {
            title: "阿尔法穿透",
            description: "移除 氦-3 的上限。",
            cost: new Decimal(100000000),
            currencyDisplayName: "放射性",
            currencyInternalName: "radiation",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("o",14); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF7F7F'};
                } else {
                    return {};
                }
            }
        },
        101: {
            title: "单方向的路",
            description: "开始生产强相互作用力。",
            cost: new Decimal(1),
            currencyDisplayName: "胶子",
            canAfford() {
                return getBuyableAmount("p", 21).gte(1);
            },
            pay() {
                setBuyableAmount("p", 21, getBuyableAmount("p", 21).sub(1));
            },
            unlocked() { return true; },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7FFF7F'};
                } else {
                    return {};
                }
            }
        },
        102: {
            title: "新启程",
            description: "中微子加成强相互作用力，但效果被强相互作用力降低，同时解锁新的成就与氢升级。",
            cost: new Decimal(2),
            currencyDisplayName: "胶子",
            canAfford() {
                return getBuyableAmount("p", 21).gte(2);
            },
            pay() {
                setBuyableAmount("p", 21, getBuyableAmount("p", 21).sub(2));
            },
            effect() {
                return player.points.add(1).log(player.p.gluonForce).add(1);
            },
            effectDisplay() { return "x" + format(this.effect()); },
            unlocked() { return true; },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7FFF7F'};
                } else {
                    return {};
                }
            }
        },
        111: {
            title: "！？强强？！",
            description: "强相互作用力加成中微子。",
            effect() {
                return player.p.gluonForce.add(1);
            },
            effectDisplay() { return "x" + format(this.effect()); },
            cost: new Decimal(10),
            currencyDisplayName: "强相互作用力",
            currencyInternalName: "gluonForce",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p", 101); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#BFFF3F'};
                } else {
                    return {};
                }
            }
        },
        112: {
            title: "服务器繁忙",
            description: "胶子加成中微子。",
            effect() {
                return getBuyableAmount("p", 21).add(1).pow(getBuyableAmount("p", 21)).add(1);
            },
            effectDisplay() { return "x" + format(this.effect()); },
            cost: new Decimal(100),
            currencyDisplayName: "强相互作用力",
            currencyInternalName: "gluonForce",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p", 111); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#BFFF3F'};
                } else {
                    return {};
                }
            }
        },
        113: {
            title: "依旧有用",
            description: "已完成的成就数量加成中微子。",
            effect() {
                let len = getAchievementCount();
                return new Decimal(len).add(1).pow(len).add(1).floor();
            },
            effectDisplay() { return "x" + format(this.effect()); },
            cost: new Decimal(890),
            currencyDisplayName: "强相互作用力",
            currencyInternalName: "gluonForce",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p", 111); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#BFFF3F'};
                } else {
                    return {};
                }
            }
        },
        114: {
            title: "裂隙填补 I",
            description: "胶子加成氢，并解锁新的氢升级。",
            effect() {
                return getBuyableAmount("p", 21).add(1).factorial().add(1);
            },
            effectDisplay() { return "x" + format(this.effect()); },
            cost: new Decimal(1250),
            currencyDisplayName: "强相互作用力",
            currencyInternalName: "gluonForce",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p", 111); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#BFFF3F'};
                } else {
                    return {};
                }
            }
        },
        121: {
            title: "自相互作用",
            description: "胶子降低氦价格。",
            effect() {
                return two.pow(two.pow(getBuyableAmount("p", 21).add(1)));
            },
            effectDisplay() { return "/" + format(this.effect()); },
            cost: new Decimal(1000000),
            currencyDisplayName: "强相互作用力",
            currencyInternalName: "gluonForce",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p", 18); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#BFFF3F'};
                } else {
                    return {};
                }
            }
        },
        122: {
            title: "海阔天空",
            description: "胶子加成氢能。",
            effect() {
                return getBuyableAmount("p", 21).add(2);
            },
            effectDisplay() { return "x" + format(this.effect()); },
            cost: new Decimal(2000000),
            currencyDisplayName: "强相互作用力",
            currencyInternalName: "gluonForce",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p", 18); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#BFFF3F'};
                } else {
                    return {};
                }
            }
        },
        123: {
            title: "旅途",
            description: "胶子加成已完成的成就数量。",
            effect() {
                return getBuyableAmount("p", 21).add(1);
            },
            effectDisplay() { return "+" + format(this.effect()); },
            cost: new Decimal(3000000),
            currencyDisplayName: "强相互作用力",
            currencyInternalName: "gluonForce",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p", 18); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#BFFF3F'};
                } else {
                    return {};
                }
            }
        },
        124: {
            title: "长效化",
            description: "强相互作用力加成已完成的成就数量。",
            effect() {
                return player.p.gluonForce.add(1).log2().add(1).floor();
            },
            effectDisplay() { return "+" + format(this.effect()); },
            cost: new Decimal(4000000),
            currencyDisplayName: "强相互作用力",
            currencyInternalName: "gluonForce",
            currencyLayer: "p",
            unlocked() { return hasUpgrade("p", 18); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#BFFF3F'};
                } else {
                    return {};
                }
            }
        },
    },
    buyables:{
        11: {
            title: "粒子加速器|原初",
            cost(x) {
                let a = x.add(1).mul(x.div(5).add(1).mul(10))
                if(x.gte(30)) a = x.pow(x.root(2))
                return a
            },
            display() { return "加成中微子。<br>价格：" + format(this.cost()) + "中微子<br>当前数量：" + format(getBuyableAmount(this.layer, this.id)) + "<br>当前效果：" + format(this.effect()) + "x<br>上限数量：" + format(this.purchaseLimit())},
            canAfford() { return player.points.gte(this.cost()) },
            buy() {
                player.points = player.points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x){
                if(hasUpgrade("h",51)){
                    x = powsoftcap(x,one,ten)
                    let a = two.mul(x.pow(getBuyableAmount("p",12))).pow(x) 
                    if(!hasUpgrade("li",111))a = powsoftcap(a,n(1e30),five)
                    if(hasUpgrade("p",67)&&getBuyableAmount("p",14).gte(1)) a = a.mul(buyableEffect("p",14))
                    if(hasUpgrade("o",32)) a = a.mul(buyableEffect("p",13))
                    return a
                }
                else {
                    let a = x.mul(0.166686).add(1)
                    if(hasUpgrade("p",15)) a = x.mul(0.66686).add(1)
                    if(getBuyableAmount("p",12).gte(1)) a = x.mul(buyableEffect("p",12).add(0.66686))
                    if(hasUpgrade("p",67)&&getBuyableAmount("p",14).gte(1)) a = a.mul(buyableEffect("p",14))
                    if(hasUpgrade("o",32)) a = a.mul(buyableEffect("p",13))
                    return a
                }              
            },
            purchaseLimit(){
                let a = ten
                if(hasUpgrade("p",22)) a = a.add(upgradeEffect("p",22))
                if(hasUpgrade("he",21)) a = a.add(upgradeEffect("he",21))
                if(hasUpgrade("p",45)) a = a.add(upgradeEffect("p",45))
                return a
            },
            unlocked(){return hasUpgrade("p",21)},
            style: { width: "225px",height: "225px"}
        },
        12: {
            title: "粒子加速器|桁架",
            cost(x) {
                let a = x.add(1).mul(x.add(1).mul(1e4))
                if(x.gte(8)) a = x.pow(x)
                return a
            },
            display() { return "加成 粒子加速器|原初。<br>价格：" + format(this.cost()) + "中微子<br>当前数量：" + format(getBuyableAmount(this.layer, this.id)) + "<br>当前效果：+" + format(this.effect()) + "<br>上限数量：" + format(this.purchaseLimit())},
            canAfford() { return player.points.gte(this.cost()) },
            buy() {
                player.points = player.points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x){
                let a = x.mul(0.166686)
                if(hasUpgrade("p",51)) a = x.mul(n(0.166686).add(upgradeEffect("p",51)))
                a = a.mul(buyableEffect("p",13))
                if(hasUpgrade("p",67)&&getBuyableAmount("p",14).gte(1)) a = a.mul(buyableEffect("p",14))
                return a
            },
            purchaseLimit(){
                let a = eight
                if(hasUpgrade("p",25)) a = a.add(upgradeEffect("p",25))
                if(hasUpgrade("p",45)) a = a.add(upgradeEffect("p",45))
                return a
            },
            unlocked(){return hasUpgrade("p",21)&&hasUpgrade("p",31)},
            style: { width: "225px",height: "225px"}
        },
        13: {
            title: "粒子加速器|相织",
            cost(x) {
                x = x.add(3)
                a = x.pow(x.pow(2))
                return a
            },
            display() { return "加成 粒子加速器|桁架。<br>价格：" + format(this.cost()) + "中微子<br>当前数量：" + format(getBuyableAmount(this.layer, this.id)) + "<br>当前效果：" + format(this.effect()) + "x<br>上限数量：" + format(this.purchaseLimit())},
            canAfford() { return player.points.gte(this.cost()) },
            buy() {
                player.points = player.points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x){
                let a = x.mul(12.5).add(1)
                if(hasUpgrade("p",67)&&getBuyableAmount("p",14).gte(1)) a = a.mul(buyableEffect("p",14))
                return a
            },
            purchaseLimit(){
                let a = n(20)
                if(hasUpgrade("p",45)) a = Infinity
                return a
            },
            unlocked(){return hasUpgrade("p",54)},
            style: { width: "225px",height: "225px"}
        },
        14: {
            title: "粒子加速器|核心",
            cost(x) {
                x = x.add(3)
                a = x.pow(x.pow(3))
                return a
            },
            display() { return "加成前三种粒子加速器。<br>价格：" + format(this.cost()) + "中微子<br>当前数量：" + format(getBuyableAmount(this.layer, this.id)) + "<br>当前效果：" + format(this.effect()) + "x<br>上限数量：" + format(this.purchaseLimit())},
            canAfford() { return player.points.gte(this.cost()) },
            buy() {
                player.points = player.points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x){
                let a = x.pow(1.66686).add(1)
                return a
            },
            purchaseLimit(){
                let a = ten
                if(hasAchievement("a",44)) a = Infinity
                return a
            },
            unlocked(){return hasUpgrade("p",67)},
            style: { width: "225px",height: "225px"}
        },
        21: {
            title: "升华",
            cost(x) {
                if (x === undefined) x = getBuyableAmount(this.layer, this.id);
                return Decimal.pow(10, Decimal.pow(10, x));
            },
            display() {
                let text = "升华 <span style='color:#FFFFFF;text-shadow:0 0 10px'>"
                         + format(this.cost())
                         + "</span> 中微子以获得 1 胶子，并";
                if (getBuyableAmount("p", 21).gte(1)) {
                    text += "强制进行一次第二行重置。";
                } else {
                    text += "强制进行一次第一行重置。";
                }
                return text;
            },
            canAfford() {
                return player.points.gte(this.cost());
            },
            buy() {
                let currentGluon = getBuyableAmount("p", 21);
                let currentForce = player.p.gluonForce || zero;

                let savedPUpgrades = player.p.upgrades
                    ? player.p.upgrades.filter(id => Number(id) >= 100)
                    : [];

                let resetHHe = currentGluon.gte(1);

                layerDataReset("p");
                player.points = getStartPoints();
                player.p.points = getStartPoints();
                player.p.buyables[21] = currentGluon.add(1);
                player.p.gluonForce = currentForce;
                player.p.upgrades = savedPUpgrades;

                if (resetHHe) {
                    layerDataReset("h",  ['milestones', 'achievements']);
                    layerDataReset("he", ['milestones', 'achievements']);
                }

                updateTemp();
                updateTemp();
                needCanvasUpdate = true;
            },
            unlocked() {
                return true; 
            },
            style() {
                return {
                    width: "225px",height: "225px",'background-color': this.canAfford() ? "#7FFF7F" : "#BF8F8F",
                };
            }
        }
    },
    bars: {
        balanceBar: {
            direction: RIGHT,
            width: 400,
            height: 20,
            progress() { return player.p.balance; },
            unlocked() { return true; },
            fillStyle() {
                let r = 235 + (162 - 235) * this.progress();
                let g = 64 + (249 - 64) * this.progress();
                let b = 52 + (252 - 52) * this.progress();
                return { "background-color": "rgb(" + r + ", " + g + ", " + b + ")" };
            },
            borderStyle() { return { "border-color": "#fced9f" }; },
        },
    },
    clickables: {
        11: {
            title: "将中微子转化为电子",
            display() {
                let gain = player.points.add(1).log2().add(1).log2().add(1).floor();
                if (hasUpgrade('li',14)) gain = gain.mul(layers.li.LiboostElectrons()).floor();
                if (hasUpgrade('p',71)) gain = gain.mul(upgradeEffect("p",71)).floor();
                if (hasUpgrade('li',81)) gain = gain.mul(upgradeEffect("li",81)).floor();
                if (hasUpgrade('b',51)) gain = gain.mul(upgradeEffect("b",51)).floor();
                if (hasUpgrade('c',23)) gain = gain.mul(upgradeEffect("c",23)).floor();
                if (hasAchievement('a',35)) gain = gain.mul(achievementEffect("a",35)).floor();
                if (hasMilestone('c', 1)) gain = gain.mul(player.c.entropy.add(1).pow(player.c.oil).add(1).log2().add(1)).floor();
                if (hasUpgrade('p',87)) gain = gain.mul(upgradeEffect("p",87)).floor();
                if (hasMilestone('he',14)) gain = gain.mul(layers.he.temPointEffect10()).floor();
                if (hasAchievement('a',51)) gain = gain.mul(player.f.balloon.add(1)).floor();
                if (fluorineHeliumCompleted) gain = gain.mul(10);
                if(player.b.inBorane) gain = gain.pow(0.66686).floor();
                if(player.c.inExtract) gain = gain.pow(0.666).floor();
                return "消耗 <span style='color:#FFFFFF;text-shadow:0 0 10px'>"+format(player.points)+"</span> 中微子，获得 <span style='color:#111177;text-shadow:0 0 10px'>"+format(gain)+"</span> 电子。<br>（至少转化 1e100 中微子）";
            },
            unlocked() { return true; },
            canClick() { return player.points.gte(1e100); },
            onClick() {
                let gain = player.points.add(1).log2().add(1).log2().add(1).floor();
                if (hasUpgrade('li',14)) gain = gain.mul(layers.li.LiboostElectrons()).floor();
                if (hasUpgrade('p',71)) gain = gain.mul(upgradeEffect("p",71)).floor();
                if (hasUpgrade('li',81)) gain = gain.mul(upgradeEffect("li",81)).floor();
                if (hasUpgrade('b',51)) gain = gain.mul(upgradeEffect("b",51)).floor();
                if (hasUpgrade('c',23)) gain = gain.mul(upgradeEffect("c",23)).floor();
                if (hasAchievement('a',35)) gain = gain.mul(achievementEffect("a",35)).floor();
                if (hasMilestone('c', 1)) gain = gain.mul(player.c.entropy.add(1).pow(player.c.oil).add(1).log2().add(1)).floor();
                if (hasUpgrade('p',87)) gain = gain.mul(upgradeEffect("p",87)).floor();
                if (hasMilestone('he',14)) gain = gain.mul(layers.he.temPointEffect10()).floor();
                if (hasAchievement('a',51)) gain = gain.mul(player.f.balloon.add(1)).floor();
                if (fluorineHeliumCompleted) gain = gain.mul(10);
                if(player.b.inBorane) gain = gain.pow(0.66686).floor();
                if(player.c.inExtract) gain = gain.pow(0.666).floor();
                player.points = zero
                player.p.electrons = player.p.electrons.add(gain);
            },
            style() {
                return {
                    'background-color': this.canClick() ? "#3F3FFF" : "#BF8F8F",
                };
            }
        },
        21: {
            title: "将中微子和电子转化为光子",
            display() {
                let gain = player.points.pow(player.p.electrons);
                if (hasUpgrade("p", 92)) gain = gain.pow(upgradeEffect("p", 92));
                if (hasUpgrade("p", 94)) gain = gain.pow(upgradeEffect("p", 94));
                if (!hasUpgrade("p", 93)) gain = gain.add(1).ln().add(1).ln().add(1).floor();
                if (hasUpgrade("p", 93)) gain = gain.add(1).log2().add(1).log2().add(1).floor();
                if (hasUpgrade("li", 24)) gain = gain.mul(layers.li.LiboostPhotons());
                if (hasUpgrade('li',142)) gain = gain.mul(upgradeEffect("li",142)).floor();
                if (hasMilestone("c", 10)) gain = gain.mul(player.c.oil.add(1).pow(player.c.oil).add(1).ln().add(1));
                if (hasAchievement('a',43)) gain = gain.mul(achievementEffect("a",43)).floor();
                if (hasUpgrade('b',71)) gain = gain.mul(upgradeEffect("b",71)).floor();
                if (hasMilestone('he',16)) gain = gain.mul(layers.he.temPointEffect11()).floor();
                if (totalAmmoniaTier() >= 9) gain = gain.mul(n(totalAmmoniaTier() + 1).log10().add(1).floor());
                if(player.c.inExtract) gain = gain.pow(0.666);
                return "消耗你所有的中微子和电子，获得 <span style='color:#777733;text-shadow:0 0 10px'>"+format(gain)+"</span> 光子。<br>（至少转化 1e9 电子）";
            },
            unlocked() { return true; },
            canClick() { return player.p.electrons.gte(1e9); },
            onClick() {
                let gain = player.points.pow(player.p.electrons);
                if (hasUpgrade("p", 92)) gain = gain.pow(upgradeEffect("p", 92));
                if (hasUpgrade("p", 94)) gain = gain.pow(upgradeEffect("p", 94));
                if (!hasUpgrade("p", 93)) gain = gain.add(1).ln().add(1).ln().add(1).floor();
                if (hasUpgrade("p", 93)) gain = gain.add(1).log2().add(1).log2().add(1).floor();
                if (hasUpgrade("li", 24)) gain = gain.mul(layers.li.LiboostPhotons());
                if (hasUpgrade('li',142)) gain = gain.mul(upgradeEffect("li",142)).floor();
                if (hasMilestone("c", 10)) gain = gain.mul(player.c.oil.add(1).pow(player.c.oil).add(1).ln().add(1));
                if (hasAchievement('a',43)) gain = gain.mul(achievementEffect("a",43)).floor();
                if (hasUpgrade('b',71)) gain = gain.mul(upgradeEffect("b",71)).floor();
                if (hasMilestone('he',16)) gain = gain.mul(layers.he.temPointEffect11()).floor();
                if (totalAmmoniaTier() >= 9) gain = gain.mul(n(totalAmmoniaTier() + 1).log10().add(1).floor());
                if(player.c.inExtract) gain = gain.pow(0.666);
                player.points = zero;
                player.p.electrons = zero;
                player.p.photons = player.p.photons.add(gain);
            },
            style() {
                return {
                    'background-color': this.canClick() ? "#FFFF7F" : "#BF8F8F",
                };
            }
        },
        31: {
            title: "←",
            unlocked() { return true; },
            canClick() { return player.p.balance > 0; },
            onClick() { player.p.balance = 0; },
            style: { width: "50px","background-color": "#FF3F3F" },
        },
        32: {
        title: "-",
            unlocked() { return true; },
            canClick() { return player.p.balance > 0; },
            onClick() { player.p.balance = Math.max(player.p.balance - 0.05, 0); },
            style: { width: "50px","background-color": "#FF3F3F" },
        },
        33: {
            title: "C",
            unlocked() { return true; },
            canClick() { return player.p.balance != 0.5; },
            onClick() { player.p.balance = 0.5; },
            style: { width: "50px","background-color": "#FFFF7F" },
        },
        34: {
            title: "+",
            unlocked() { return true; },
            canClick() { return player.p.balance < 1; },
            onClick() { player.p.balance = Math.min(player.p.balance + 0.05, 1); },
            style: { width: "50px","background-color": "#3FFFFF" },
        },
        35: {
            title: "→",
            unlocked() { return true; },
            canClick() { return player.p.balance < 1; },
            onClick() { player.p.balance = 1; },
            style: { width: "50px","background-color": "#3FFFFF" },
        },
    },
    update(diff) {
        player.p.points = new Decimal(player.points.toString());
        let wavesPerSec = player.p.photons.mul(player.p.balance);
        let radPerSec = player.p.photons.mul(Decimal.sub(1, player.p.balance));
        if (hasUpgrade("p", 91)) wavesPerSec = wavesPerSec.mul(upgradeEffect("p", 91));
        if (hasUpgrade("p", 95)) radPerSec = radPerSec.mul(upgradeEffect("p", 95));

    player.p.waves = player.p.waves.add(wavesPerSec.mul(diff));
    player.p.radiation = player.p.radiation.add(radPerSec.mul(diff));
        if (hasUpgrade("p", 82)) {
            if (tmp.li && tmp.li.buyables && tmp.li.buyables[31] && tmp.li.buyables[31].canAfford) {
                buyBuyable("li", 31);
            }
        }
        if (hasUpgrade("p", 84)) {
            if (tmp.c && tmp.c.buyables && tmp.c.buyables[11] && tmp.c.buyables[11].canAfford) {
                buyBuyable("c", 11);
            }
        }
        if (hasUpgrade("p", 97)) {
            let gain = player.points.pow(player.p.electrons);
            if (hasUpgrade("p", 92)) gain = gain.pow(upgradeEffect("p", 92));
            if (hasUpgrade("p", 94)) gain = gain.pow(upgradeEffect("p", 94));
            if (!hasUpgrade("p", 93)) gain = gain.add(1).ln().add(1).ln().add(1).floor();
            if (hasUpgrade("p", 93)) gain = gain.add(1).log2().add(1).log2().add(1).floor();
            if (hasUpgrade("li", 24)) gain = gain.mul(layers.li.LiboostPhotons());
            if (hasUpgrade('li',142)) gain = gain.mul(upgradeEffect("li",142)).floor();
            if (hasMilestone("c", 10)) gain = gain.mul(player.c.oil.add(1).pow(player.c.oil).add(1).ln().add(1));
            if (hasAchievement('a',43)) gain = gain.mul(achievementEffect("a",43)).floor();
            if (hasMilestone('he',16)) gain = gain.mul(layers.he.temPointEffect11()).floor();
            if (totalAmmoniaTier() >= 9) gain = gain.mul(n(totalAmmoniaTier() + 1).log10().add(1).floor());
            if (player.c.inExtract) gain = gain.pow(0.666);
            player.p.photons = player.p.photons.add(gain.mul(diff));
        }
        if (hasUpgrade("p", 101)) {
            let rate = getBuyableAmount("p", 21)
            if (hasUpgrade("p",102)) rate = rate.mul(upgradeEffect("p",102))
            if (hasAchievement("a",27)) rate = rate.mul(achievementEffect("a",27))
            if (hasUpgrade("h",26)) rate = rate.mul(upgradeEffect("h",26))
            if (hasUpgrade("h",27)) rate = rate.mul(upgradeEffect("h",27))
            if (hasUpgrade("h",28)) rate = rate.mul(upgradeEffect("h",28))
            player.p.gluonForce = player.p.gluonForce.add(rate.mul(diff));
        }
    },
    tabFormat: {
        "中微子": {   
            content: [
                "main-display",
                "p",
                ["buyables", [1]],
                ["upgrades",[1,2,3,4,5]],
            ],
        }, 
        "电子": {   
            content: [
                "main-display",
                "prestige-button",
                ["display-text", function(){ 
                    return "你有 <span style='color:#3F3FFF;text-shadow:0 0 10px'>"+format(player.p.electrons)+"</span> 电子"; 
                }],
                ["clickables",[1]],
                ["upgrades",[6,7]], 
            ],
            unlocked(){return hasUpgrade("p",55)},
            buttonStyle: {'border-color': '#3F3FFF'},
            style: {
                background: "linear-gradient(135deg, #000000, #1F1F3F)",
                minHeight: "100vh"
            }
        },
        "光子": {
            content: [
                "main-display",
                "prestige-button",
                ["display-text", function(){ return "你有 <span style='color:#FFFF7F;text-shadow:0 0 10px'>"+format(player.p.photons)+"</span> 光子"; }],
                ["display-text", function() {
                    let rate = player.p.photons.times(player.p.balance);
                    if (hasUpgrade("p", 91)) {
                        rate = rate.mul(upgradeEffect("p", 91));
                    }
                    return "你有  <span style='color:#7FFFFF;text-shadow:0 0 10px'>" + format(player.p.waves) + "</span> 光波 (+<span style='color:#7FFFFF;text-shadow:0 0 10px'>" + format(rate) + "</span>/s)";
                }],
                ["display-text", function() {
                    let rate = player.p.photons.times(Decimal.sub(1, player.p.balance));
                    if (hasUpgrade("p", 95)) {
                        rate = rate.mul(upgradeEffect("p", 95));
                    }
                    return "你有 <span style='color:#FF7F7F;text-shadow:0 0 10px'>" + format(player.p.radiation) + "</span> 放射性 (+<span style='color:#FF7F7F;text-shadow:0 0 10px'>" + format(rate) + "</span>/s)";
                }],
                ["clickables", [2]],
                // ---------- 平衡滑条区域（新增） ----------
                ["bar", "balanceBar"],
                ["clickables", [3]],
                ["display-text", function(){ return "平衡值：" + format(player.p.balance, 2); }],
                // -----------------------------------------
                ["upgrades", [8,9]],
            ],
            unlocked(){ return hasUpgrade("b",55); },
            buttonStyle: {'border-color': '#FFFF7F'},
            style: {
                background: "linear-gradient(135deg, #000000, #3F3F1F)",
                minHeight: "100vh"
            }
        },
        "胶子": {
            content: [
                "main-display",
                ["display-text", function(){ return "你有 <span style='color:#7FFF7F;text-shadow:0 0 10px'>"+format(getBuyableAmount("p",21))+"</span> 胶子"; }],
                ["buyables", [2]],
                ["upgrades", [10]],
            ],
            unlocked() { return player.s.activeChallenge == 11; },
            buttonStyle: { 'border-color': '#7FFF7F' },
            style: {
                background: "linear-gradient(135deg, #000000, #2F3F2F)",
                minHeight: "100vh"
            }
        },
        "强相互作用力": {
            content: [
                "main-display",
                ["display-text", function(){ 
                    let rate = getBuyableAmount("p", 21);
                    if (hasUpgrade("p",102)) rate = rate.mul(upgradeEffect("p",102))
                    if (hasAchievement("a",27)) rate = rate.mul(achievementEffect("a",27))
                    if (hasUpgrade("h",26)) rate = rate.mul(upgradeEffect("h",26))
                    if (hasUpgrade("h",27)) rate = rate.mul(upgradeEffect("h",27))
                    if (hasUpgrade("h",28)) rate = rate.mul(upgradeEffect("h",28))
                    return "你有 <span style='color:#BFFF3F;text-shadow:0 0 10px'>"+format(player.p.gluonForce)+"</span> 强相互作用力 (+<span style='color:#BFFF3F;text-shadow:0 0 10px'>" + format(rate) + "</span>/s)"; 
                }],
                ["upgrades", [11,12]],
            ],
            unlocked() { return hasUpgrade("p",101); },
            buttonStyle: { 'border-color': '#BFFF3F' },
            style: {
                background: "linear-gradient(135deg, #000000, #2F3F2=1F)",
                minHeight: "100vh"
            }
        },
    },
    style: {
        background: "linear-gradient(135deg, #000000, #3F3F3F)",
        minHeight: "100vh"
    },
})
/*
/////
/hhh/
/hhh/
/hhh/
/hhhhhhhhhh/
/hhhhhhhhhhh/
/hhh/   /hhh/
/hhh/   /hhh/
/hhh/   /hhh/
/hhh/   /hhh/
*/
addLayer("h", {
    name: "h",
    symbol: "H",
    position: 0, 
    startData() { return {
        unlocked: false,
        balloon: new Decimal(0),
        power: new Decimal(0),
		points: new Decimal(0),
        balloonMax: new Decimal(0),
        upTime: new Decimal(0),
        keepUpTime: true,
        upgradeAutobuy: true,
        autoGetHpowerBalloon: true,
        autoGetBalloon: true,
    }},
    color: "#FF66DD",
    requires: new Decimal(1000000),
    resource: "氢",
    baseResource: "中微子",
    baseAmount() {return player.points},
    type: "normal", 
    exponent: 0.5,
    marked(){ return fluorineHydrogenCompleted()
        ? { symbol: "F", color: "#7FFF3F" }
        : false; },
    gainMult() {
        let mult = one
        if (fluorineHeliumCompleted()) mult = mult.mul(10);
        if(hasUpgrade("h",15)) mult = mult.add(upgradeEffect("h",15))
        if(hasUpgrade("h",22)) mult = mult.mul(upgradeEffect("h",22))
        if(hasUpgrade("h",13)) mult = mult.mul(upgradeEffect("h",13))
        if(hasUpgrade("h",14)) mult = mult.mul(upgradeEffect("h",14))
        if(hasUpgrade("h",31)) mult = mult.mul(upgradeEffect("h",31))
        if(hasUpgrade("he",11)) mult = mult.mul(upgradeEffect("he",11))
        if(hasMilestone("h",3)) mult = mult.mul(layers.h.balloonBoostH())
        if(player.li.unlocked) mult = mult.mul(layers.li.LiboostH())
        if(player.h.upTime.gt(0)) mult = mult.mul(layers.h.boomedBalloonBoostH())
        if(getBuyableAmount("he",12).gte(1)) mult = mult.mul(buyableEffect("he",12))
        if(hasMilestone("he",1)) mult = mult.mul(layers.he.temPointBoostH())
        if(hasUpgrade("p",52)) mult = mult.mul(upgradeEffect("p",52))
        if(hasUpgrade("p",63)&&!hasMilestone("c",6)) mult = mult.mul(upgradeEffect("p",63))
        if(hasUpgrade("p",63)&&hasMilestone("c",6)) mult = mult.div(upgradeEffect("p",63))
        if(hasUpgrade("be",13)) mult = mult.mul(upgradeEffect("be",13))
        if(hasUpgrade("be",22)) mult = mult.mul(upgradeEffect("be",22))
        if(hasUpgrade("b",41)) mult = mult.mul(upgradeEffect("b",41))
        if(hasUpgrade("b",74)) mult = mult.mul(upgradeEffect("b",74))
	    if(hasAchievement('a', 16)) mult = mult.mul(achievementEffect('a', 16))
        if(hasMilestone("c",11)) mult = mult.mul(player.c.oil.pow(player.c.points).add(1).log2().add(1))
        if(hasUpgrade("f",11)) mult = mult.mul(upgradeEffect("f",11))
        if(hasUpgrade("p",114)) mult = mult.add(upgradeEffect("p",114))
        if(hasUpgrade("h",18)) mult = mult.mul(upgradeEffect("h",18))
        if(totalAmmoniaTier() >= 10) mult = mult.mul(n(totalAmmoniaTier() + 1).pow(4).add(1));
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        let exp = one
        if(player.b.inBorane) exp = exp.mul(0.66686)
        if(player.c.inExtract) exp = exp.mul(0.666)
        return exp
    },
    row: 0, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "h", description: "H: 进行一次氢重置", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return true},
    passiveGeneration() { 
        let a = new Decimal(0)
        if(hasUpgrade("h",44)) a = upgradeEffect("h",44).div(100)
        if(hasMilestone("li",3)&&player.h.upgradeAutobuy) a = a.max(0.01)
        if(hasMilestone("li",8)) a = a.add(1)
        return a
    },
    upgrades:{
        11:{
            title:"氢原子",
            description:"氢加成中微子。",
            effect(){
                let effect = one
                if(!hasUpgrade("o",21)) effect = effect.add(player.h.points.add(1).mul(10).log(10))
                if(hasUpgrade("o",21)) effect = effect.add(player.h.points.add(1).ln().add(1))
                if(hasUpgrade("h",18)) effect = effect.add(player.h.points.add(1).mul(2).add(1).pow(2).add(1))
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(1),
            unlocked(){return player.h.unlocked},
        },
        12:{
            title:"氢原子核",
            description:"解锁更多中微子与氢的升级，并略微加成中微子获取。",
            effect(){
                let effect = n(1.1)
                if(hasUpgrade("h",24)) effect = effect.mul(1.1)
                if(hasUpgrade("h",43)) effect = effect.mul(1.2)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(3),
            unlocked(){return (hasUpgrade("h",11))},
        },   
        13:{
            title:"氘",
            description:"解锁更多中微子升级，并小幅加成氢获取。",
            effect(){
                let effect = n(1.2)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(63),
            unlocked(){return (hasUpgrade("h",12))&&hasUpgrade("h",23)},
        },     
        14:{
            title:"氚",
            description:"氢加成自身。",
            effect() {
                if (hasUpgrade("p", 85)) {
                    return player.h.points.add(1).log2().add(1)
                } else {
                    return player.h.points.add(1).log10().root(1.4).add(1);
                }
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(127),
            unlocked(){return (hasUpgrade("h",13))&&hasUpgrade("h",23)},
        },    
        15:{
            title:"氢气球e308",
            description:"气球进一步加成氢。",
            effect(){
                let effect = player.h.balloon.pow(2)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(58),
            unlocked(){return player.be.unlocked},
            currencyDisplayName: "气球",
            currencyInternalName: "balloon",
            currencyLayer: "h",
        }, 
        16:{
            title:"孙笑氚",
            description:"已购买的中微子升级数量加成中微子。",
            effect() {
                return new Decimal(player.p.upgrades.length).add(1).pow(2).add(1)
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(258),
            unlocked(){return (player.s.activeChallenge == 11)},
        }, 
        17:{
            title:"三氢阳离子",
            description:"已购买的氢升级数量加成中微子。",
            effect() {
                return new Decimal(player.h.upgrades.length).add(1).pow(2).add(1)
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(600),
            unlocked(){return (player.s.activeChallenge == 11)},
        }, 
        18:{
            title:"三原子氢",
            description:"强相互作用力加成氢，并优化 氢原子 的公式。",
            effect() {
                return player.p.gluonForce.add(1).pow(0.5).add(1)
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(1500),
            unlocked(){return (player.s.activeChallenge == 11)},
        }, 
        21:{
            title:"氢核外电子",
            description:"小幅加成中微子获取。",
            effect(){
                let effect = n(1.2)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(7),
            unlocked(){return (hasUpgrade("h",12))},
        },
        22:{
            title:"氢质子",
            description:"略微加成氢获取。",
            effect(){
                let effect = n(1.1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(15),
            unlocked(){return (hasUpgrade("h",21))},
        },
        23:{
            title:"氢中子",
            description:"解锁更多氢升级，并优化 高能中微子 的公式。",
            cost: new Decimal(31),
            unlocked(){return (hasUpgrade("h",22))},
        },
        24:{
            title:"氢气球",
            description:"解锁气球，并略微加成 氢原子核 效果。",
            cost: new Decimal(131071),
            unlocked(){return (hasUpgrade("h",14))&&hasUpgrade("p",51)&&hasAchievement("a",12)},
        },     
        25:{
            title:"扩容",
            description:"气球数量增幅电能上限。",
            effect(){
                let effect = player.h.balloon.pow(0.6).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(68),
            unlocked(){return player.be.unlocked},
            currencyDisplayName: "气球",
            currencyInternalName: "balloon",
            currencyLayer: "h",
        }, 
        26:{
            title:"新启程 II",
            description:"氢加成强相互作用力，但效果被强相互作用力降低。",
            effect(){
                return player.points.add(1).log(player.p.gluonForce).add(1);
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(1000000),
            unlocked(){return hasUpgrade("p",102)},
        }, 
        27:{
            title:"水合氢离子",
            description:"已购买的中微子升级数量加成强相互作用力。",
            effect() {
                return new Decimal(player.p.upgrades.length).add(1).log2().add(1)
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(3000000),
            unlocked(){return hasUpgrade("p",102)},
        }, 
        28:{
            title:"水合二氢离子",
            description:"已购买的氢升级数量加成强相互作用力，并解锁新的中微子升级。",
            effect() {
                return new Decimal(player.h.upgrades.length).add(1).log2().add(1)
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(6000000),
            unlocked(){return hasUpgrade("p",102)},
        }, 
        31:{
            title:"氢气分子",
            description:" 氢能加成氢。",
            effect(){
                let effect = player.h.power
                if(hasUpgrade("n",13)) effect = effect.add(1).log2().add(1)
                if(!hasUpgrade("n",13)) effect = effect.add(1).root(4)
                if(effect.gte(10)&&!hasUpgrade("n",13)) effect = effect.log(4).add(9)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(2),
            currencyDisplayName: "气球",
            currencyInternalName: "balloon",
            currencyLayer: "h",
            unlocked(){return (hasMilestone("h",3))},
        },       
        32:{
            title:"氢离子",
            description:" 气球加成氢能。",
            effect(){
                let effect = player.h.balloon.add(1)
                if(effect.gte(10)&&!hasUpgrade("n",12)) effect = effect.log(2).add(10)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(3),
            currencyDisplayName: "气球",
            currencyInternalName: "balloon",
            currencyLayer: "h",
            unlocked(){return (hasUpgrade("h",31))},
        }, 
        33:{
            title:"氢负离子",
            description:"氢能加成自身。",
            effect(){
                let effect = player.h.power
                if(hasUpgrade("n",13)) effect = effect.add(1).ln().add(1)
                if(!hasUpgrade("n",13)) effect = effect.add(1).root(5)
                if(effect.gte(10)&&!hasUpgrade("n",13)) effect = effect.log(5).add(9)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(4),
            currencyDisplayName: "气球",
            currencyInternalName: "balloon",
            currencyLayer: "h",
            unlocked(){return (hasUpgrade("h",32))},
        },
        34:{
            title:"氢实验",
            description:"优化气球加成氢的公式。",
            cost: new Decimal(5),
            currencyDisplayName: "气球",
            currencyInternalName: "balloon",
            currencyLayer: "h",
            unlocked(){return (hasUpgrade("h",33))},
        },
        35:{
            title:"扩容增幅",
            description:" 扩容 的效果同时对电能获取有效。",
            cost: new Decimal(79),
            unlocked(){return hasMilestone("be",3)},
            currencyDisplayName: "气球",
            currencyInternalName: "balloon",
            currencyLayer: "h",
        },   
        41:{
            title:"能量巨大",
            description:"解锁气球爆炸。",
            cost: new Decimal(1e11),
            unlocked(){return player.he.unlocked},
        },
        42:{
            title:"能量超大",
            description:"爆炸持续时间加成爆炸效果，并加成爆炸持续时间 20 s。",
            effect(){
                let effect = n(20)
                return effect
            },
            effectDisplay(){return "+"+formatTime(this.effect())},
            cost: new Decimal(7),
            currencyDisplayName: "气球",
            currencyInternalName: "balloon",
            currencyLayer: "h",
            unlocked(){return (hasUpgrade("h",41))},
        },
        43:{
            title:"新的气球",
            description:"解锁氦气球，并小幅加成 氢原子核 效果。",
            cost: new Decimal(10),
            unlocked(){return (hasUpgrade("h",42))},
            currencyDisplayName: "气球",
            currencyInternalName: "balloon",
            currencyLayer: "h",
        },    
        44:{
            title:"转移重心",
            description:"解锁新的氦层升级，并自动获取重置时的 1% 氢 /s。",
            effect(){
                let effect = one
                return effect
            },
            effectDisplay(){return "+"+format(this.effect())+"%"},
            cost: new Decimal(12),
            unlocked(){return (hasUpgrade("h",43))},
            currencyDisplayName: "气球",
            currencyInternalName: "balloon",
            currencyLayer: "h",
        },    
        45:{
            title:"更强的爆炸 II",
            description:"氢能加成气球与氦气球爆炸时间，并优化 更强的爆炸 的公式。",
            effect(){
                let effect = player.h.power.add(1).log(10).add(1)
                return effect
            },
            effectDisplay(){return "+"+formatTime(this.effect())},
            cost: new Decimal(81),
            currencyDisplayName: "气球",
            currencyInternalName: "balloon",
            currencyLayer: "h",
            unlocked(){return hasMilestone("be",3)},
        },  
        51:{
            title:"粒子提升",
            description:"彻底优化 粒子加速器|原初 的效果公式。",
            cost: new Decimal(200),
            currencyDisplayName: "气球",
            currencyInternalName: "balloon",
            currencyLayer: "h",
            unlocked(){return hasMilestone("h",5)},
        },  
        52:{
            title:"发展",
            description:"削弱 温度点效果|蓐收 和 温度点效果|共工 的效果，但是移除它们的软上限。",
            cost: new Decimal(220),
            currencyDisplayName: "气球",
            currencyInternalName: "balloon",
            currencyLayer: "h",
            unlocked(){return hasUpgrade("h",51)},
        },  
        53:{
            title:"解离 I",
            description:"爆炸气球的时间始终等于爆炸后加成时间。",
            cost: new Decimal(273),
            currencyDisplayName: "气球",
            currencyInternalName: "balloon",
            currencyLayer: "h",
            unlocked(){return hasUpgrade("h",52)},
        }, 
        54:{
            title:"解离 II",
            description:"爆炸氦气球的时间始终等于爆炸后加成时间。",
            cost: new Decimal(278),
            currencyDisplayName: "气球",
            currencyInternalName: "balloon",
            currencyLayer: "h",
            unlocked(){return hasUpgrade("h",53)},
        },
        55:{
            title:"终极加速",
            description:"平方已完成成就个数。",
            cost: new Decimal(282),
            effect(){
                let eff = two
                return eff
            },
            effectDisplay(){return "^"+format(this.effect())},
            currencyDisplayName: "气球",
            currencyInternalName: "balloon",
            currencyLayer: "h",
            unlocked(){return  hasUpgrade("h",54)},
        },
    },
    milestones:{
        1: {
            requirementDescription: "10 氢",
            effectDescription: "第一行重置时保留中微子升级。",
            done(){ return player.h.points.gte(10); },
            unlocked: true,
        },
        2: {
            requirementDescription: "100 氢",
            effectDescription: "第一行重置时保留中微子可购买，并解锁更多新机制。",
            done(){ return player.h.points.gte(100); },
            unlocked: true,
        },
        3:{
            requirementDescription: "1 气球",
            effectDescription: "翻倍氢能获取，且气球加成氢，并解锁更多氢升级。",
            done(){return player.h.balloon.gte(1)},
            unlocked: true,
        },
        4:{
            requirementDescription: "7 氦气球",
            effectDescription: "氦气球加成中微子，并解锁爆炸氦气球。",
            done(){return player.he.balloon.gte(7)},
            unlocked(){return hasUpgrade("h",43)},
        },
        5:{
            requirementDescription: "200 气球",
            effectDescription: "解锁第五行氢升级。",
            done(){return player.h.balloon.gte(200)},
            unlocked(){return hasMilestone("h",4)},
        },
        6:{
            requirementDescription: "4 氟气球",
            effectDescription: "进一步优化氦气球加成中微子的公式。",
            done(){return player.f.balloon.gte(4)},
            unlocked(){return player.f.balloon.gte(2)},
        },
        7:{
            requirementDescription: "5 氖气球",
            effectDescription: "氖气球加成免费的合成氨阶层。",
            done(){return player.ne.balloon.gte(5)},
            unlocked(){return player.ne.balloon.gte(1)},
        },
    },
    clickables:{
        11:{
            title:"将氢转化为氢能",
            display() {return "将你一半的氢转化为氢能。<br>当前转化获取量：" + format(layers.h.HpowerGet()) + "<br>（至少转化 25000 氢）"},
            unlocked() {return true},
            canClick() {if (hasAchievement("a", 13)) return true;return player.h.points.gte(25000)},
            onClick() {
                player.h.power = player.h.power.add(layers.h.HpowerGet()).max(0);
                player.h.points = player.h.points.div(2);
            },
        },
        12: {
            title: "将氢能输入进气球",
            display() {
                if (inFluorineChallenge()) return "气球已被禁用。";
                let m = balloonGainMult();
                let newBalloon = player.h.power.add(10).log(layers.h.balloonFloor()).sub(2).floor().max(0).mul(m);
                let needF = player.h.balloon.div(m).floor().add(1);
                let nextPower = layers.h.balloonFloor().pow(needF.add(2)).sub(10).max(0);
                return "将你所有的氢能转化为气球。<br>转化后气球数量：" + format(newBalloon) +
                    "<br>下一个气球：" + format(nextPower) + "氢能<br>";
            },
            unlocked() { return true; },
            canClick() {
                if (inFluorineChallenge()) return false;
                let m = balloonGainMult();
                let newBalloon = player.h.power.add(10).log(layers.h.balloonFloor()).sub(2).floor().max(0).mul(m);
                return newBalloon.gt(player.h.balloon);
            },
            onClick() {
                if (inFluorineChallenge()) return;
                let newBalloon = player.h.power.add(10).log(layers.h.balloonFloor()).sub(2).floor().max(0).mul(balloonGainMult());
                if (newBalloon.lte(player.h.balloon)) return;
                player.h.balloon = newBalloon;
                if (player.h.balloonMax.lt(newBalloon)) player.h.balloonMax = newBalloon;
                player.h.power = zero;
            },
        },
        13: {
            title: "将氦输入进气球",
            display() {
                if (inFluorineChallenge()) return "氦气球已被禁用。";
                return "将你所有的氦转化为氦气球。<br>转化后氦气球数量：" +
                    format(player.he.points) +
                    "<br>下一个氦气球：" + format(player.he.points.add(1)) + "氦<br>";
           },
            unlocked() { return hasUpgrade("h", 43); },
            canClick() {
                if (inFluorineChallenge()) return false;
                return player.he.points.gte(player.he.balloon.add(1));
            },
            style() { return { 'background-color': this.canClick() ? "#FFBBDD" : "#BF8F8F" }; },
            onClick() {
                if (inFluorineChallenge()) return;
                player.he.balloon = player.he.points;
                if (!hasUpgrade("he", 31)) player.he.points = zero;
            },
        },
        21: {
            title: "爆炸气球！",
            display() {
                if (hasMilestone("c",8)) return "爆炸气球已被移除。";
                return "将你（一半，向下取整）的气球爆炸！<br>爆炸效果：氢能获取x <span style='color:#773366;text-shadow:0 0 10px'>"+format(layers.h.boomedBalloonBoostHpower())+"</span> ，氢获取 x <span style='color:#773366;text-shadow:0 0 10px'>"+format(layers.h.boomedBalloonBoostH())+"</span> ，<br>时间:" + formatTime(player.h.upTime) + "<br>爆炸后加成时间：<br>" + formatTime(layers.h.addUpTime()) + "<br>时间上限：" + formatTime(layers.h.boomedBalloonBoostLimitTime());
            },
            canClick() {
                if (inFluorineChallenge()) return false;
                if (hasMilestone("c",8)) return false;
                return player.h.balloon.gte(2);
            },
            onClick() {
                if (inFluorineChallenge()) return;
                if (hasMilestone("c",8)) return;
                player.h.upTime = player.h.upTime.add(layers.h.addUpTime())
                player.h.balloon = player.h.balloon.sub(player.h.balloon.div(2).floor())
            },
            unlocked() {return hasUpgrade("h",41)},
        },
        22: {
            title: "爆炸氦气球！",
            display() {
                if (hasMilestone("c",9)) return "爆炸氦气球已被移除。";
                return "将你（一半，向下取整）的气球爆炸！<br>爆炸效果：氢能获取x <span style='color:#FF66DD;text-shadow:0 0 10px'>"+format(layers.he.boomedBalloonBoostHpower())+"</span> ，中微子获取 x<span style='color:#FFFFFF;text-shadow:0 0 10px'>"+format(layers.he.boomedBalloonBoostPoints())+"</span>，<br>时间:" + formatTime(player.he.upTime) + "<br>爆炸后加成时间：<br>" + formatTime(layers.he.addUpTime()) + "<br>时间上限：" + formatTime(layers.he.boomedBalloonBoostLimitTime());
            },
            canClick() {
                if (inFluorineChallenge()) return false;
                if (hasMilestone("c",9)) return false;
                return player.he.balloon.gte(2);
            },
            onClick() {
                if (inFluorineChallenge()) return;
                if (hasMilestone("c",9)) return;
                player.he.upTime = player.he.upTime.add(layers.he.addUpTime())
                player.he.balloon = player.he.balloon.sub(player.he.balloon.div(2).floor())
            },
            style() { 
                return { 
                    'background-color': this.canClick() ? "#FFBBDD" : "#BF8F8F",
                };
            },
            unlocked() {return hasMilestone("h",4)},
        },
        // ========== 新增：氮气球转化 ==========
        31: {
            title: "将氮转化为氮气球",
            display() {
                if (inFluorineChallenge()) return "氮气球已被禁用。";
                let m = balloonGainMult();
                let gain = player.n.points.add(1).log2().add(1).floor().mul(m);
                let nextNeed = two.pow(player.n.balloon.div(m).floor()).sub(1).max(0);
                return "将你所有的氮转化为氮气球。<br>转化后氮气球数量：" +
                    format(gain) + "<br>下一个氮气球：" + format(nextNeed) + " 氮";
            },
            unlocked() { return hasMilestone("n", 6); },
            canClick() {
                if (inFluorineChallenge()) return false;
                let m = balloonGainMult();
                let gain = player.n.points.add(1).log2().add(1).floor().mul(m);
                return gain.gt(player.n.balloon);
            },
            style() {
                return {
                    'background-color': this.canClick() ? "#000000" : "#BF8F8F",
                    'color': this.canClick() ? "#FFFFFF" : "#000000",
                };
            },
            onClick() {
                if (inFluorineChallenge()) return;
                let newBalloon = player.n.points.add(1).log2().add(1).floor().mul(balloonGainMult());
                if (newBalloon.lte(player.n.balloon)) return;
                player.n.balloon = newBalloon;
                player.n.points = zero;
            },
        },
        32: {
            title: "将氧转化为氧气球",
            display() {
                if (inFluorineChallenge()) return "氧气球已被禁用。";
                let gain = layers.o.oxygenBalloonGain();
                return "将你所有的氧转化为氧气球。<br>转化后氧气球数量：" +
                    format(gain) +
                    "<br>下一个氧气球：" + format(layers.o.nextOxygenBalloonNeed()) + " 氧";
            },
            unlocked() { return hasUpgrade("o", 22); },
            canClick() {
                if (inFluorineChallenge()) return false;
                return layers.o.oxygenBalloonGain().gt(player.o.balloon);
            },
            style() { return { 'background-color': this.canClick() ? "#BBDDFF" : "#BF8F8F" }; },
            onClick() {
                if (inFluorineChallenge()) return;
                let newBalloon = layers.o.oxygenBalloonGain();
                if (newBalloon.lte(player.o.balloon)) return;
                player.o.balloon = newBalloon;
                player.o.points = zero;
            },
        },
        33: {
            title: "将氟转化为氟气球",
            display() {
                if (inFluorineChallenge()) return "氟气球已被禁用。";
                let m = balloonGainMult();
                let gain = player.f.points.add(1).log10().add(1).floor().mul(m);
                let nextNeed = ten.pow(player.f.balloon.div(m).floor()).sub(1).max(0);
                return "将你所有的氟转化为氟气球。<br>转化后氟气球数量：" +
                    format(gain) + "<br>下一个氟气球：" + format(nextNeed) + " 氟";
            },
            unlocked() { return hasAchievement("a", 51); },
            canClick() {
                if (inFluorineChallenge()) return false;
                let m = balloonGainMult();
                let gain = player.f.points.add(1).log10().add(1).floor().mul(m);
                return gain.gt(player.f.balloon);
            },
            style() { return { 'background-color': this.canClick() ? "#7FFF3F" : "#BF8F8F" }; },
            onClick() {
                if (inFluorineChallenge()) return;
                let newBalloon = player.f.points.add(1).log10().add(1).floor().mul(balloonGainMult());
                if (newBalloon.lte(player.f.balloon)) return;
                player.f.balloon = newBalloon;
                player.f.points = zero;
            },
        },
        34: {
            title: "将氖转化为氖气球",
            display() {
                let gain = player.ne.points.add(1).floor();
                let nextNeed = player.ne.balloon.floor().sub(1).max(0);
                return "将你所有的氖转化为氖气球。<br>转化后氖气球数量：" +
                    format(gain) + "<br>下一个氖气球：" + format(nextNeed) + "氖";
            },
            unlocked() { return hasMilestone("ne", 1); },
            canClick() {
                let gain = player.ne.points.add(1).floor();
                return gain.gt(player.ne.balloon);
            },
            style() { return { 'background-color': this.canClick() ? "#FF6600" : "#BF8F8F" }; },
            onClick() {
                if (inFluorineChallenge()) return;
                let newBalloon = player.ne.points.add(1).floor();
                if (newBalloon.lte(player.ne.balloon)) return;
                player.ne.balloon = newBalloon;
                player.ne.points = zero;
            },
        },
    },
    update(diff){
        if (!(player.h.balloon instanceof Decimal) || isNaN(player.h.balloon.toNumber())) player.h.balloon = new Decimal(0);
        if (!(player.h.balloonMax instanceof Decimal) || isNaN(player.h.balloonMax.toNumber())) player.h.balloonMax = new Decimal(0);
        if (!(player.he.balloon instanceof Decimal) || isNaN(player.he.balloon.toNumber())) player.he.balloon = new Decimal(0);
        if (!player.n) player.n = getStartLayerData('n');
        if (!(player.n.balloon    instanceof Decimal) || isNaN(player.n.balloon.toNumber()))    player.n.balloon    = new Decimal(0);
        if (!(player.n.balloonMax instanceof Decimal) || isNaN(player.n.balloonMax.toNumber())) player.n.balloonMax = new Decimal(0);
        if (!player.o) player.o = getStartLayerData('o');
        if (!(player.o.balloon    instanceof Decimal) || isNaN(player.o.balloon.toNumber()))    player.o.balloon    = new Decimal(0);
        if (!(player.o.balloonMax instanceof Decimal) || isNaN(player.o.balloonMax.toNumber())) player.o.balloonMax = new Decimal(0);
        if (!player.f) player.f = getStartLayerData('f');
        if (!(player.f.balloon    instanceof Decimal) || isNaN(player.f.balloon.toNumber()))    player.f.balloon    = new Decimal(0);
        if (!(player.f.balloonMax instanceof Decimal) || isNaN(player.f.balloonMax.toNumber())) player.f.balloonMax = new Decimal(0);
        if (!player.ne) player.ne = getStartLayerData('ne');
        if (!(player.ne.balloon    instanceof Decimal) || isNaN(player.ne.balloon.toNumber()))    player.ne.balloon    = new Decimal(0);
        if (!(player.ne.balloonMax instanceof Decimal) || isNaN(player.ne.balloonMax.toNumber())) player.ne.balloonMax = new Decimal(0);
        if(player.h.upTime.gt(0)) player.h.upTime = player.h.upTime.sub(diff)
        if(player.h.upTime.lt(0)) player.h.upTime = zero
        if(player.h.upTime.gt(layers.h.boomedBalloonBoostLimitTime())) player.h.upTime = layers.h.boomedBalloonBoostLimitTime()
        if(player.he.upTime.gt(0)) player.he.upTime = player.he.upTime.sub(diff)
        if(player.he.upTime.lt(0)) player.he.upTime = zero
        if(player.he.temPointUpTime.gt(0)) player.he.temPointUpTime = player.he.temPointUpTime.sub(diff)
        if(player.he.temPointUpTime.lt(0)) player.he.temPointUpTime = zero
        if(player.he.upTime.gt(layers.he.boomedBalloonBoostLimitTime())) player.he.upTime = layers.he.boomedBalloonBoostLimitTime()
        if (player.h.balloonMax.lt(player.h.balloon)) player.h.balloonMax = player.h.balloon;
        // ---------- 氢气球爆炸时间 ----------
        if (hasUpgrade('h', 53)) {
            player.h.upTime = layers.h.addUpTime();
        } else {
            if(player.h.upTime.gt(0)) player.h.upTime = player.h.upTime.sub(diff)
            if(player.h.upTime.lt(0)) player.h.upTime = zero
            if(player.h.upTime.gt(layers.h.boomedBalloonBoostLimitTime())) player.h.upTime = layers.h.boomedBalloonBoostLimitTime()
            if(player.h.keepUpTime && hasMilestone("li",2)) player.h.upTime = layers.h.boomedBalloonBoostLimitTime()
        }
    
        // ---------- 氦气球爆炸时间 ----------
        if (hasUpgrade('h', 54)) {
            player.he.upTime = layers.he.addUpTime();
        } else {
            if(player.he.upTime.gt(0)) player.he.upTime = player.he.upTime.sub(diff)
            if(player.he.upTime.lt(0)) player.he.upTime = zero
            if(player.he.upTime.gt(layers.he.boomedBalloonBoostLimitTime())) player.he.upTime = layers.he.boomedBalloonBoostLimitTime()
            if(player.he.keepUpTime && hasMilestone("li",5)) player.he.upTime = layers.he.boomedBalloonBoostLimitTime()
        }
        if(player.h.upgradeAutobuy&&(hasMilestone("li",3)||hasUpgrade("c",11))){
            buyUpgrade("h",11);buyUpgrade("h",12);buyUpgrade("h",13);buyUpgrade("h",14);buyUpgrade("h",21);buyUpgrade("h",22);buyUpgrade("h",23);buyUpgrade("h",24);buyUpgrade("h",31);buyUpgrade("h",32);buyUpgrade("h",33);buyUpgrade("h",34);buyUpgrade("h",41);buyUpgrade("h",42);buyUpgrade("h",43);buyUpgrade("h",44)
            if(hasUpgrade("li",71)||hasUpgrade("c",11)){
                buyUpgrade("h",15);buyUpgrade("h",25);buyUpgrade("h",35);buyUpgrade("h",45)
            }
        }
        if(player.he.upgradeAutobuy&&(hasMilestone("li",4)||hasUpgrade("c",11))){
            buyUpgrade("he",11);buyUpgrade("he",12);buyUpgrade("he",21);buyUpgrade("he",22);buyUpgrade("he",23);buyUpgrade("he",24);buyUpgrade("he",31);buyUpgrade("he",32);buyUpgrade("he",33);buyUpgrade("he",34);
            if(hasUpgrade("li",71)||hasUpgrade("c",11)){
                buyUpgrade("he",41);buyUpgrade("he",42);buyUpgrade("he",43);buyUpgrade("he",44);buyUpgrade("he",45);buyUpgrade("he",51);buyUpgrade("he",52);buyUpgrade("he",53);buyUpgrade("he",54);buyUpgrade("he",55);buyUpgrade("he",61);buyUpgrade("he",62);buyUpgrade("he",63);buyUpgrade("he",64)
            }
        } 
        if(hasMilestone("li",6)&&player.h.autoGetHpowerBalloon&&!inFluorineChallenge()) {
            player.h.power = player.h.power.max(0);
            let gain = layers.h.HpowerGet().div(hasMilestone("b",7)?0.1:10).mul(diff);
            player.h.power = player.h.power.add(gain).max(0);
            let floor = layers.h.balloonFloor();
            let newBalloon = player.h.power.add(10).log(floor).sub(2).floor().max(0).mul(balloonGainMult());
            if (newBalloon.gt(player.h.balloon)) player.h.balloon = newBalloon;
            if (player.h.balloonMax.lt(player.h.balloon)) player.h.balloonMax = player.h.balloon;
        }
        if(hasMilestone("li",7)&&player.he.autoGetBalloon&&!inFluorineChallenge()) {
            player.he.balloon = player.he.points.max(0)
        }
        if(hasMilestone("li",7)&&player.he.buyableAutobuy) {
            buyBuyable("he",11);buyBuyable("he",12)
        }
        if(hasMilestone("li",9)&&player.p.buyableAutobuy) {
            if(hasUpgrade("p",54)){
                let amount11 = player.p.points.root(2).add(1).ssqrt().pow(2).floor().add(1)
                let amount12 = player.p.points.add(1).ssqrt().floor().add(1)
                if(getBuyableAmount("p",11).lt(amount11)) setBuyableAmount("p",11,amount11)
                if(getBuyableAmount("p",12).lt(amount12)) setBuyableAmount("p",12,amount12)
            }
            else {buyBuyable("p",11);buyBuyable("p",12)}
        }

        // ===== 氟化-氢奖励：自动购买氮气球 / 氧气球 / 氟气球（不消耗资源）=====
        if (fluorineHydrogenCompleted() && !inFluorineChallenge()) {
            if (hasMilestone("n", 6)) {
                let newBalloon = player.n.points.add(1).log2().add(1).floor().mul(balloonGainMult());
                if (newBalloon.gt(player.n.balloon)) {
                    player.n.balloon = newBalloon;
                    if (player.n.balloonMax.lt(newBalloon)) player.n.balloonMax = newBalloon;
                }
            }
            if (hasUpgrade("o", 22)) {
                let newBalloon = layers.o.oxygenBalloonGain().mul(balloonGainMult());
                if (newBalloon.gt(player.o.balloon)) {
                    player.o.balloon = newBalloon;
                    if (player.o.balloonMax.lt(newBalloon)) player.o.balloonMax = newBalloon;
                }
            }
            if (hasAchievement("a", 51)) {
                let newBalloon = player.f.points.add(1).log10().add(1).floor().mul(balloonGainMult());
                if (newBalloon.gt(player.f.balloon)) {
                    player.f.balloon = newBalloon;
                    if (player.f.balloonMax.lt(newBalloon)) player.f.balloonMax = newBalloon;
                }
            }
        }
        if (hasUpgrade("li", 151) && hasUpgrade("p", 67) && !hasAchievement("a", 44)) {
            if (getBuyableAmount("p", 14).lt(10)) {
                setBuyableAmount("p", 14, new Decimal(10));
            }
        }
    },
    balloonBoostH(){
        let mult = player.h.balloon.add(1).pow(2).add(1)
        if(hasUpgrade("h",34)&&!hasUpgrade("li",112)) mult = player.h.balloon.add(1).pow(3).add(1)
        if(hasUpgrade("li",112)) mult = player.h.balloon.pow(player.h.balloon.add(1).log2().add(1)).add(1)
        return mult
    },
    HpowerGet(){
        if (player.h.points.lt(0)) return zero;
        let exp = hasMilestone("c",17) ? 3 : 2;
        let get = player.h.points.div(2).root(exp)
        if(hasMilestone("c",1)) get = get.div(eight.root(2))
        if(hasMilestone("h",3)) get = get.mul(2)
        if(hasUpgrade("h",32)) get = get.mul(upgradeEffect("h",32))
        if(hasUpgrade("h",33)) get = get.mul(upgradeEffect("h",33))
        if(getBuyableAmount("he",11).gte(1)) get = get.mul(buyableEffect("he",11))
        if(player.h.upTime.gt(0)) get = get.mul(layers.h.boomedBalloonBoostHpower())
        if(player.he.upTime.gt(0)) get = get.mul(layers.he.boomedBalloonBoostHpower())
        if(player.li.unlocked) get = get.mul(layers.li.LiboostHpower())
        if(hasUpgrade("li",42)) get = get.mul(upgradeEffect("li",42))
        if(hasUpgrade("li",92)) get = get.mul(upgradeEffect("li",92))
        if(hasMilestone("he",8)) get = get.mul(layers.he.temPointBoostHpower())
        if(hasUpgrade("b",33)) get = get.mul(upgradeEffect("b",33))
        if(hasUpgrade("o",24)) get = get.mul(upgradeEffect("o",24))
        if(hasMilestone("c",14)) get = get.mul(pala(player.c.oil,player.c.oil.add(1).log2().add(1)).add(1).log(2).add(1))
        if(hasMilestone("p",122)) get = get.mul(upgradeEffect("p",122))

        if (!hasUpgrade('c', 13)) {
            if (get.gte(1e61)) get = powsoftcap(get, layers.h.HpowerGetsoftcap1start(), three);
        } //1软

        if(player.b.inBorane) get = get.pow(0.66686)
        if(player.c.inExtract) get = get.pow(0.666)
        return get
    },
    HpowerGetsoftcap1start(){
        let start = n(1e61)
        return start
    },
    addUpTime(){
        let t = player.h.balloon.floor().mul(10)
        return t
    },
    boomedBalloonBoostH(){
        let mult = four 
        if(hasUpgrade("h",42)&&!hasUpgrade("h",45)) mult = mult.mul(player.h.upTime.root(2).add(1))
        if(hasUpgrade("h",45)) mult = mult.mul(player.h.upTime.add(1))
        return mult
    },  
    boomedBalloonBoostHpower(){
        let mult = five
        if(hasUpgrade("h",42)&&!hasUpgrade("h",45)) mult = mult.mul(player.h.upTime.root(3).add(1))
        if(hasUpgrade("h",45)) mult = mult.mul(player.h.upTime.add(1))
        return mult
    }, 
    boomedBalloonBoostLimitTime(){
        let t = n(30)
        if(hasUpgrade("h",42)) t = t.add(upgradeEffect("h",42))
        if(hasUpgrade("h",45)) t = t.add(upgradeEffect("h",45))
        return t
    },
    balloonFloor(){
        let floor = ten
        return floor
    },
    tabFormat: {
        "主页": {
            content: [
                "main-display",
                "prestige-button",
                ["display-text", 
                    function(){return "你有 <span style='color:#FFFFFF;text-shadow:0 0 10px'>"+format(player.points)+"</span> 中微子"}],
                "upgrades",
                ["milestones", function() {
                    let data = {};
                    if (tmp.h && tmp.h.milestones) {
                        if (tmp.h.milestones[1]) data[1] = tmp.h.milestones[1];
                        if (tmp.h.milestones[2]) data[2] = tmp.h.milestones[2];
                    }
                    return data;
                }],
            ],
            unlocked(){return hasUpgrade("h",24)||player.li.unlocked}
    },
        "气球": {
            content: [
                "main-display",
                "prestige-button",
                ["display-text", 
                    function(){return "你有 <span style='color:#FFFFFF;text-shadow:0 0 10px'>"+format(player.points)+"</span> 中微子"}],
                "clickables",
                ["display-text",function(){
                    let a = "你有 <span style='color:#FF66DD;text-shadow:0 0 10px'>"+format(player.h.power)+"</span> 氢能"
                    if (!hasUpgrade('c', 13) && layers.h.HpowerGet().gt(layers.h.HpowerGetsoftcap1start())) a = a + "（受软上限限制）"
                    return a
                }],
                ["display-text",function(){
                    let a = "你有 <span style='color:#FF66DD;text-shadow:0 0 10px'>"+format(player.h.balloon)+"</span> 气球"
                    let b = ""
                    if(hasMilestone("h",3)) b = "，气球加成氢 <span style='color:#FF66DD;text-shadow:0 0 10px'>"+format(layers.h.balloonBoostH())+"</span> 倍"
                    return a + b
                }],
                ["display-text",function(){
                    let a = ""
                    let b = ""
                    if(hasUpgrade("h",43)) a = "你有 <span style='color:#FFBBDD;text-shadow:0 0 10px'>"+format(player.he.balloon)+"</span> 氦气球"
                    if(hasMilestone("h",4)) b = "，氦气球加成中微子 <span style='color:#FFFFFF;text-shadow:0 0 10px'>"+format(layers.he.balloonBoostPoints())+"</span> 倍"
                    return a + b
                }],
                ["display-text",function(){
                    let a = ""
                    if(hasMilestone("n",6)) a = "你有 <span style='color:#000000;text-shadow:0 0 10px'>"+format(player.n.balloon)+"</span> 氮气球，氮气球加成氮和游戏速度 <span style='color:#777777;text-shadow:0 0 10px'>"+format(tmp.speedMult)+"</span> 倍"
                    return a
                }],
                ["display-text",function(){
                    let a = ""
                    if(hasUpgrade("o",22)) a = "你有 <span style='color:#BBDDFF;text-shadow:0 0 10px'>"+format(player.o.balloon)+"</span> 氧气球，氧气球加成已完成的成就个数 <span style='color:#FFFF3F;text-shadow:0 0 10px'>"+format(layers.o.oxygenBalloonEffect())+"</span> 倍"
                    return a
                }],
                ["display-text",function(){
                    let a = ""
                    if(hasAchievement("a",51)) a = "你有 <span style='color:#7FFF3F;text-shadow:0 0 10px'>"+format(player.f.balloon)+"</span> 氟气球，氟气球加成电子 <span style='color:#3F3FFF;text-shadow:0 0 10px'>"+format(player.f.balloon.add(1))+"</span> 倍"
                    return a
                }],
                ["display-text",function(){
                    let a = ""
                    if(hasMilestone("ne",1)) a = "你有 <span style='color:#FF6600;text-shadow:0 0 10px'>"+format(player.ne.balloon)+"</span> 氖气球，氖气球降低硼价格 <span style='color:#992200;text-shadow:0 0 10px'>"+format(player.ne.balloon.add(1).pow(player.ne.balloon.add(1).log2().add(1)).add(1).pow(player.ne.balloon.add(1).pow(player.ne.balloon.add(1).log2().add(1)).add(1)).add(1))+"</span> 倍"
                    return a
                }],
                ["milestones", function() {
                    let data = {};
                    if (tmp.h && tmp.h.milestones) {
                        for (let id = 3; id <= 7; id++) {
                            if (tmp.h.milestones[id]) data[id] = tmp.h.milestones[id];
                        }
                    }
                    return data;
                }]
            ],
            unlocked(){return hasUpgrade("h",24)}
        },
    },
    style: {
        background: "linear-gradient(135deg, #000000, #3F003F)",
        minHeight: "100vh"
    },
    onPrestige: function() {
        if (!hasMilestone("h",1)) {
            let savedGluon = player.p.buyables && player.p.buyables[21] ? player.p.buyables[21] : zero;
            let savedForce = player.p.gluonForce || zero;
            let savedPUpgrades = player.p.upgrades ? player.p.upgrades.filter(id => Number(id) >= 100) : [];

            player.p.upgrades = savedPUpgrades;
            player.p.buyables = getStartBuyables('p');
            
            player.p.buyables[21] = savedGluon;
            player.p.gluonForce = savedForce;
        } else if (!hasMilestone("h",2)) {
            let savedGluon = player.p.buyables && player.p.buyables[21] ? player.p.buyables[21] : zero;
            let savedForce = player.p.gluonForce || zero;
            let savedPUpgrades = player.p.upgrades ? player.p.upgrades.filter(id => Number(id) >= 100) : [];

            player.p.upgrades = savedPUpgrades;
            player.p.buyables = getStartBuyables('p');
            
            player.p.buyables[21] = savedGluon;
            player.p.gluonForce = savedForce;
        }
    },
})
/*
////
/hh/
/hh/
/hh/
/hhhhhhhh/      eeeeee
/hhhhhhhhh/    ee    ee
/hh/   /hh/    Celestee     uwu
/hh/   /hh/    ee           去玩Celeste!
/hh/   /hh/    ee    ee
/hh/   /hh/     eeeeee
*/
addLayer("he", {
    name: "he",
    symbol: "He",
    position: 1,
    branches: ["h"],
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        balloon: new Decimal(0),
        upTime: new Decimal(0),
        autoReset: true,
        upgradeAutobuy: true,
        keepUpTime: true,
        autoGetBalloon: true,
        temperature: new Decimal(1.4e32),
        temPoint: new Decimal(0),
        buyableAutobuy: true,
        temPointUpTime: new Decimal(0),
        clicks: new Decimal(0),
        autoTemPoint: true,
    }},
    color: "#FFBBDD",
    requires: new Decimal(1e11),
    resource: "氦",
    baseResource: "中微子",
    baseAmount() {return player.points},
    type: "static",
    exponent() {
        let exp = 1;
        if (hasMilestone("c", 2)) {
            exp += 0.25;
        }
        return Math.max(exp, 0.1);
    },
    marked(){ return fluorineHeliumCompleted()
        ? { symbol: "F", color: "#7FFF3F" }
        : false; },
    gainMult() {
        let mult = one
        if(player.li.unlocked) mult = mult.div(layers.li.LidivHecost())
        if(hasMilestone("he",2)) mult = mult.div(layers.he.temPointdivHecost())
        if(hasAchievement('a', 21)) mult = mult.div(achievementEffect('a', 21))
        if(hasMilestone("be",1)) mult = mult.div(2)
        if(hasUpgrade("p",64)) mult = mult.div(upgradeEffect("p",64))
        if(hasUpgrade("p",72)) mult = mult.div(upgradeEffect("p",72))
        if(hasUpgrade("li",72)) mult = mult.div(upgradeEffect("li",72))
        if(hasUpgrade("b",24)) mult = mult.div(upgradeEffect("b",24))
        if(hasUpgrade("b",42)) mult = mult.div(upgradeEffect("b",42))
        if(hasMilestone("c",8)) mult = mult.div(player.c.oil.add(1).pow(player.c.oil))
        if(hasUpgrade("o",33)) mult = mult.div(upgradeEffect("o",33))
        if(hasUpgrade("o",34)) mult = mult.div(upgradeEffect("p",96))
        if(hasUpgrade('f',32)) mult = mult.div(upgradeEffect('f',32))
        if(hasMilestone("ne",5)) mult = mult.div(getBuyableAmount("ne", 22).add(1).pow(getBuyableAmount("ne", 22).mul(player.ne.points)))
        if(hasUpgrade('p',121)) mult = mult.div(upgradeEffect('p',121))
        return mult
    },
    gainExp() {
        let exp = one
        return exp
    },
    row: 0,
    hotkeys: [
        {key: "e", description: "E: 进行一次氦重置", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return hasMilestone("h",2)||player.he.unlocked},
    canBuyMax(){return hasUpgrade("he",31)||hasMilestone("li",4)},
    autoPrestige() {return hasMilestone("li",1)&&player.he.autoReset},
    resetsNothing() {return hasMilestone("li",1)},
    upgrades:{
        11:{
            title:"氦原子",
            description:" 氦加成氢。",
            effect(){
                let effect = player.he.points.add(1).pow(2).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(1),
            unlocked(){return player.he.unlocked},
        },
        12:{
            title:"氦原子核",
            description:" 氦加成中微子。",
            effect(){
                let effect = player.he.points.add(1)
                if(effect.gte(10)&&!hasUpgrade("n",11)) effect = effect.root(2).add(10)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(3),
            unlocked(){return player.he.unlocked},
        },
        13:{
            title:"宇宙本源",
            description:" 解锁更多中微子升级，并优化 粒子降温 的公式。",
            cost: new Decimal(671),
            unlocked(){return hasUpgrade("he",63)},
        },
        14:{
            title:"同位科技",
            description:" 解锁更多锂升级。",
            cost: new Decimal(771),
            unlocked(){return hasUpgrade("he",63)},
        },
        21:{
            title:"氦电子 1s1",
            description:"解锁新的中微子升级，并加成 粒子加速器|原初 上限 50。",
            effect(){
                let effect = n(50)
                return effect
            },
            effectDisplay(){return "+"+format(this.effect())},
            cost: new Decimal(15),
            unlocked(){return hasUpgrade("h",44)},
        },
        22:{
            title:"氦电子 1s2",
            description:"较小幅加成中微子，并进一步优化 高能中微子 的公式。",
            effect(){
                let effect = n(1.3)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(17),
            unlocked(){return hasUpgrade("he",21)},
        },
        23:{
            title:"氦质子 I",
            description:"氦-3 加成中微子。",
            cost: new Decimal(21),
            unlocked(){return hasUpgrade("he",22)},
        },
        24:{
            title:"氦质子 II",
            description:"氦-4 加成中微子。",
            cost: new Decimal(25),
            unlocked(){return hasUpgrade("he",23)},
        },
        31:{
            title:"氦中子 I",
            description:"氦气球转化不消耗氦，并最大重置氦。",
            cost: new Decimal(39),
            unlocked(){return hasUpgrade("he",24)},
        },
        32:{
            title:"氦中子 II",
            description:"爆炸氦气球效果的持续时间越高效果就越强，并加成时间上限 1m。",
            effect(){
                let effect = n(60)
                return effect
            },
            effectDisplay(){return "+"+formatTime(this.effect())},
            cost: new Decimal(41),
            unlocked(){return hasUpgrade("he",31)},
        },
        33:{
            title:"月壤",
            description:"优化 氦-3 的公式。",
            cost: new Decimal(45),
            unlocked(){return hasUpgrade("he",32)},
        },
        34:{
            title:"阿尔法粒子",
            description:"优化 氦-4 的公式。",
            cost: new Decimal(47),
            unlocked(){return hasUpgrade("he",33)},
        },
        41:{
            title:"开始冷却！",
            description:"解锁冷却可点击。",
            cost: new Decimal(61),
            unlocked(){return hasMilestone("li",5)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFDD00'};
                } else {
                    return {};
                }
            }
        },
        42:{
            title:"加速生产 VIII",
            description:"翻倍温度点获取。",
            cost: new Decimal(20),
            effect(){
                let effect = n(2)
                if(hasUpgrade("p",62)) effect = effect.mul(upgradeEffect("p",62))
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return hasUpgrade("he",41)},
            currencyDisplayName: "温度点",
            currencyInternalName: "temPoint",
            currencyLayer: "he",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFDD00'};
                } else {
                    return {};
                }
            }
        },
        43:{
            title:"效果发散",
            description:" 氦提升前两个温度点效果的软上限。",
            cost: new Decimal(85),
            effect(){
                let effect = player.he.points.add(1)
                if(hasUpgrade("b",34)) effect = effect.pow(upgradeEffect("b",34))
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return hasUpgrade("he",42)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFDD00'};
                } else {
                    return {};
                }
            }
        },
        44:{
            title:"高阶冷却",
            description:"解锁新的冷却可点击。",
            cost: new Decimal(300000),
            unlocked(){return hasUpgrade("he",43)},
            currencyDisplayName: "温度点",
            currencyInternalName: "temPoint",
            currencyLayer: "he",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFDD00'};
                } else {
                    return {};
                }
            }
        },
        45:{
            title:"调节温度",
            description:"优化温度的公式。",
            cost: new Decimal(6668600),
            unlocked(){return hasUpgrade("he",44)},
            currencyDisplayName: "温度点",
            currencyInternalName: "temPoint",
            currencyLayer: "he",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFDD00'};
                } else {
                    return {};
                }
            }
        },
        51:{
            title:"指数放置",
            description:" 锂加成 温度点效果|共工 的指数。",
            effect(){
                let effect = player.li.points
                return effect
            },
            effectDisplay(){return "+"+format(this.effect())},
            cost: new Decimal(30000000),
            unlocked(){return hasUpgrade("he",45)},
            currencyDisplayName: "温度点",
            currencyInternalName: "temPoint",
            currencyLayer: "he",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFDD00'};
                } else {
                    return {};
                }
            }
        },
        52:{
            title:"效果发散 II",
            description:" 锂提升 温度点效果|共工软上限。",
            cost: new Decimal(3e9),
            effect(){
                let effect = player.li.points.add(1)
                if(hasUpgrade("b",34)) effect = effect.pow(upgradeEffect("b",34))
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return hasUpgrade("he",51)},
            currencyDisplayName: "温度点",
            currencyInternalName: "temPoint",
            currencyLayer: "he",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFDD00'};
                } else {
                    return {};
                }
            }
        },
        53:{
            title:"冷却推进",
            description:" 温度点加成 提升冷却氦 的效果。",
            cost: new Decimal(3.14e16),
            effect(){
                let effect = player.he.temPoint.add(1).log(2).pow(1.3).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return hasUpgrade("he",52)},
            currencyDisplayName: "温度点",
            currencyInternalName: "temPoint",
            currencyLayer: "he",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFDD00'};
                } else {
                    return {};
                }
            }
        },
        54:{
            title:"强化冷却",
            description:"氦加成温度点。",
            cost: new Decimal(3e19),
            effect(){
                let effect = new Decimal(1.05).pow(player.he.points)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return hasUpgrade("he",53)},
            currencyDisplayName: "温度点",
            currencyInternalName: "temPoint",
            currencyLayer: "he",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFDD00'};
                } else {
                    return {};
                }
            }
        },
        55:{
            title:"强化冷却 II",
            description:"氢加成温度点。",
            cost: new Decimal(3e24),
            effect(){
                let effect = player.h.points.add(1).log(2).pow(5).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return hasUpgrade("he",54)},
            currencyDisplayName: "温度点",
            currencyInternalName: "temPoint",
            currencyLayer: "he",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFDD00'};
                } else {
                    return {};
                }
            }
        },
        61:{
            title:"强化冷却 III",
            description:"锂与铍加成温度点。",
            cost: new Decimal(3e58),
            effect(){
                let effect = player.be.points.add(3).log(3).pow(2).add(1).mul(player.li.points)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return hasUpgrade("he",55)&&hasMilestone("be",3)},
            currencyDisplayName: "温度点",
            currencyInternalName: "temPoint",
            currencyLayer: "he",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFDD00'};
                } else {
                    return {};
                }
            }
        },
        62:{
            title:"扩容 II",
            description:"温度点加成电能上限。",
            cost: new Decimal(6e60),
            effect(){
                let effect = player.he.temPoint.add(1).log(10).mul(2)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return hasUpgrade("he",55)&&hasMilestone("be",3)},
            currencyDisplayName: "温度点",
            currencyInternalName: "temPoint",
            currencyLayer: "he",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFDD00'};
                } else {
                    return {};
                }
            }
        },
        63:{
            title:"调节温度 II",
            description:"彻底优化温度的公式，并在主页解锁新的氦升级。",
            cost: new Decimal(3e68),
            unlocked(){return hasUpgrade("he",55)&&hasMilestone("be",3)},
            currencyDisplayName: "温度点",
            currencyInternalName: "temPoint",
            currencyLayer: "he",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFDD00'};
                } else {
                    return {};
                }
            }
        },
        64:{
            title:"相互作用",
            description:"温度点可以加成自身与提升冷却氦的时间。",
            effect(){
                let effect = player.he.temPoint.add(1).log2().add(1).log2().add(1)
                return effect
            },
            cost: new Decimal(7e140),
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return hasMilestone("b",2)},
            currencyDisplayName: "温度点",
            currencyInternalName: "temPoint",
            currencyLayer: "he",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFDD00'};
                } else {
                    return {};
                }
            }
        },
        65:{
            title:"超导体？！",
            description:"降低锂的成本指数。",
            effect(){
                let effect = 0.05
                return effect
            },
            cost: new Decimal(7e145),
            effectDisplay(){return "-"+format(this.effect())},
            unlocked(){return hasMilestone("b",2)},
            currencyDisplayName: "温度点",
            currencyInternalName: "temPoint",
            currencyLayer: "he",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFDD00'};
                } else {
                    return {};
                }
            }
        },
    },
    buyables:{
        11:{
            title: "氦-3",
            cost(x) {
                let a = x.pow(2).add(1).floor()
                return a
            },
            display() {
                if (hasMilestone("c", 12)) return "氦-3 已被移除。";
                return "加成氢能。<br>价格：" + format(this.cost()) + "氦（不消耗）<br>当前数量：" + format(getBuyableAmount(this.layer, this.id)) + "<br>当前效果：" + format(this.effect()) + "x<br>上限数量：" + format(this.purchaseLimit())
            },
            canAfford() {
                if (hasMilestone("c", 12)) return false;
                return player.he.points.gte(this.cost())
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x){
                if (hasMilestone("c", 12)) return one;
                let a = x.add(1)
                if(hasUpgrade("he",33)) a = a.pow(1.5)
                return a
            },
            purchaseLimit(){
                if (hasUpgrade("p", 98)) return new Decimal(Infinity);
                return n(100);
            },
            unlocked(){return hasMilestone("h",2)},
            style: { width: "225px",height: "225px"}
        },
        12:{
            title: "氦-4",
            cost(x) {
                let a = x.add(1)
                return a
            },
            display() {
                if (hasMilestone("c", 11)) return "氦-4 已被移除。";
                return "加成氢。<br>价格：" + format(this.cost()) + "氦（不消耗）<br>当前数量：" + format(getBuyableAmount(this.layer, this.id)) + "<br>当前效果：" + format(this.effect()) + "x<br>上限数量：" + format(this.purchaseLimit())
            },
            canAfford() {
                if (hasMilestone("c", 11)) return false;
                return player.he.points.gte(this.cost())
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x){
                if (hasMilestone("c", 11)) return one;
                let a = x.pow(2).add(1)
                if(hasUpgrade("he",34)) a = x.pow(2).add(x.mul(50).add(1))
                        return a
            },
            purchaseLimit(){
                if (hasUpgrade("p", 74)) return new Decimal(Infinity);
                return n(100);
            },
            unlocked(){return hasMilestone("h",2)},
            style: { width: "225px",height: "225px"}
        },
    },
    milestones:{
        1:{
            requirementDescription: "氦温度低于 2.5e31",
            effectDescription: "解锁 温度点效果|蓐收。",
            done(){return player.he.temperature.lte(2.5e31)},
            unlocked(){return hasMilestone("li",5)},
        },
        2:{
            requirementDescription: "氦温度低于 7e29",
            effectDescription: "解锁 温度点效果|句芒。",
            done(){return player.he.temperature.lte(7e29)},
            unlocked(){return hasMilestone("he",1)},
        },
        3:{
            requirementDescription: "氦温度低于 1e28",
            effectDescription: "解锁 温度点效果|共工。",
            done(){return player.he.temperature.lte(1e28)},
            unlocked(){return hasMilestone("he",2)},
        },
        4:{
            requirementDescription: "氦温度低于 1.7e27",
            effectDescription: "解锁 温度点效果|祝融。",
            done(){return player.he.temperature.lte(1.7e27)},
            unlocked(){return hasMilestone("he",3)},
        },
        5:{
            requirementDescription: "氦温度低于 1.4e27",
            effectDescription: "加成 温度点效果|祝融。",
            done(){return player.he.temperature.lte(1.4e27)},
            unlocked(){return hasMilestone("he",4)},
        },
        6:{
            requirementDescription: "氦温度低于 1.4e26",
            effectDescription: "加成 温度点效果|句芒。",
            done(){return player.he.temperature.lte(1.4e26)},
            unlocked(){return hasMilestone("he",5)},
        },
        7:{
            requirementDescription: "氦温度低于 6e25",
            effectDescription: "解锁新层级。",
            done(){return player.he.temperature.lte(6e25)},
            unlocked(){return hasMilestone("he",6)},
        },
        8:{
            requirementDescription: "温度低于 3e23",
            effectDescription: "解锁 温度点效果|后土。",
            done(){return player.he.temperature.lte(3e23)},
            unlocked(){return hasMilestone("he",7)},
        },
        9:{
            requirementDescription: "氦温度低于 3.14e16",
            effectDescription: "进一步加成 温度点效果|祝融。",
            done(){return player.he.temperature.lte(3.14e16)},
            unlocked(){return hasMilestone("he",8)},
        },
        10:{
            requirementDescription: "氦温度低于 4e12",
            effectDescription: "解锁 温度点效果|天吴。",
            done(){return player.he.temperature.lte(4e12)},
            unlocked(){return hasMilestone("he",9)},
        },
        11:{
            requirementDescription: "氦温度低于 -273.14",
            effectDescription: "解锁 温度点效果|玄冥。",
            done(){return player.he.temperature.lte(0.01)},
            unlocked(){return hasMilestone("he",10)},
        },
        12:{
            requirementDescription: "回调后氦温度低于 1e22",
            effectDescription: "解锁 温度点效果|强良。",
            done(){return hasMilestone("n",3)&&player.he.temperature.lte(1e22)},
            unlocked(){return hasMilestone("n",3)},
        },
        13:{
            requirementDescription: "回调后氦温度低于 2e21",
            effectDescription: "解锁 温度点效果|翕兹。",
            done(){return hasMilestone("n",3)&&player.he.temperature.lte(2e21)},
            unlocked(){return hasMilestone("he",12)},
        },
        14:{
            requirementDescription: "回调后氦温度低于 8e19",
            effectDescription: "解锁 温度点效果|帝江。",
            done(){return hasMilestone("n",3)&&player.he.temperature.lte(8e19)},
            unlocked(){return hasMilestone("he",13)},
        },
        15:{
            requirementDescription: "回调后氦温度低于 2.2e19",
            effectDescription: "超级加成 温度点效果|祝融。",
            done(){return hasMilestone("n",3)&&player.he.temperature.lte(2.2e19)},
            unlocked(){return hasMilestone("he",14)},
        },
        16:{
            requirementDescription: "回调后氦温度低于 3.5e16",
            effectDescription: "解锁 温度点效果|烛九阴。",
            done(){return hasMilestone("n",3)&&player.he.temperature.lte(3.5e16)},
            unlocked(){return hasMilestone("he",15)},
        },
        17:{
            requirementDescription: "回调后氦温度低于 1.75e16",
            effectDescription: "解锁 温度点效果|奢比尸。",
            done(){return hasMilestone("n",3)&&player.he.temperature.lte(1.75e16)},
            unlocked(){return hasMilestone("he",16)},
        },
    },
    clickables:{
        11:{
            title:"冷却氦",
            display() {return "点击或按住来冷却氦<br>每次点击可获得 <span style='color:#775500;text-shadow:0 0 10px'>"+format(layers.he.temPointGet())+"</span>  温度点"}, 
            unlocked() {return hasUpgrade("he",41)},
            canClick() {return true},
            onClick() {
                player.he.temPoint = player.he.temPoint.add(layers.he.temPointGet())
                player.he.clicks = player.he.clicks.add(1)
            },
            onHold(){
                player.he.temPoint = player.he.temPoint.add(layers.he.temPointGet())
            },
            style() { return { 'background-color': this.canClick()?"#FFDD00":"#BF8F8F" } },
        },
        12:{
            title:"提升冷却氦",
            display() {return "在短时间内加成温度点获取<br>剩余时间:" + formatTime(player.he.temPointUpTime) + "<br>点击后加成时间:" + formatTime(layers.he.addtemPointUpTime()) + "<br>当前倍率:" + format(layers.he.upTemPointMult()) + "x"}, 
            unlocked() {return hasUpgrade("he",44)},
            canClick() {return player.he.temPointUpTime.lte(0)||hasUpgrade("li",61)},
            onClick() {
                player.he.temPointUpTime = layers.he.addtemPointUpTime()
            },
            style() { return { 'background-color': this.canClick()?"#FFDD00":"#BF8F8F"} }
        },
    },
    bars: {
        temperature: {
            direction: RIGHT,
            width: 800,
            height: 32,
            fillStyle: {'background-color' : "#776500‌"},
            display(){
                return "你的氦现在的温度是 <span style='color:#FFDD00;text-shadow:0 0 10px'>"+format(player.he.temperature.sub(273.15))+"</span> 摄氏度（距离绝对零度 <span style='color:#FFDD00;text-shadow:0 0 10px'>"+format(player.he.temperature)+"</span>，进度 <span style='color:#FFDD00;text-shadow:0 0 10px'>"+format(this.progress().mul(100))+"</span> %）"
            },
            req(){
                let a = n(1.4e32).log(10)
                return a
            },
            progress() {
                let a = n(1).sub(player.he.temperature.log(10).div(this.req()))
                if(a.gt(1)) a = n(1)
                return a
            },
            unlocked(){return true}
        },
    },
    balloonBoostPoints(){//气球加点
        let mult = player.he.balloon.add(1)
        if(hasUpgrade("li",112)) mult = player.he.balloon.pow(player.he.balloon.add(1).log2().add(1)).add(1)
        if(hasMilestone("h",6)) mult = mult.pow(player.he.balloon.add(1).log2().add(1))
        return mult
    },
    addUpTime(){//气球炸的时间
        let t = player.he.balloon.floor().mul(10)
        return t
    },
    boomedBalloonBoostPoints(){//炸的气球加点
        let mult = ten
        if(hasUpgrade("he",32)&&!hasUpgrade("h",45)) mult = mult.mul(player.he.upTime.root(2).add(1))
        if(hasUpgrade("h",45)) mult = mult.mul(player.he.upTime.add(1))
        return mult
    },
    boomedBalloonBoostHpower(){//炸的气球加氢能
        let mult = n(15)
        if(hasUpgrade("he",32)&&!hasUpgrade("h",45)) mult = mult.mul(player.he.upTime.root(3).add(1))
        if(hasUpgrade("h",45)) mult = mult.mul(player.he.upTime.add(1))
        return mult
    }, 
    boomedBalloonBoostLimitTime(){//炸的气球时间上限
        let t = n(70)
        if(hasUpgrade("he",32)) t = t.add(upgradeEffect("he",32))
        if(hasUpgrade("h",45)) t = t.add(upgradeEffect("h",45))
        return t
    },
    temPointGet(){//温度点获取
        let get = one
        if(hasMilestone("li",7)) get = get.mul(layers.li.LiboostTemPoint())
        if(hasUpgrade("he",42)) get = get.mul(upgradeEffect("he",42))
        if(player.he.temPointUpTime.gt(0)) get = get.mul(layers.he.upTemPointMult()) 
        if(hasUpgrade("p",44)) get = get.mul(upgradeEffect("p",44))
        if(hasUpgrade("he",54)) get = get.mul(upgradeEffect("he",54))
        if(hasUpgrade("he",55)) get = get.mul(upgradeEffect("he",55))
        if(hasUpgrade("he",61)) get = get.mul(upgradeEffect("he",61))
        if(hasUpgrade("he",64)) get = get.mul(upgradeEffect("he",64))
        if(hasUpgrade("li",82)) get = get.mul(upgradeEffect("li",82))
        if(hasUpgrade("b",21)) get = get.mul(upgradeEffect("b",21))
        if(hasUpgrade("b",41)) get = get.mul(upgradeEffect("b",41))
        if(hasAchievement("a",26)) get = get.mul(achievementEffect("a",26))
        if(hasUpgrade("p",97)) get = get.mul(upgradeEffect("p",97))
        if(hasMilestone("c",2)) get = get.mul(player.c.entropy.pow(player.c.entropy.add(1).log2().add(1)))
        if(hasMilestone("ne",2)) get = get.mul(getBuyableAmount("ne", 21).pow(player.ne.points).pow(getBuyableAmount("ne", 21).mul(player.ne.points)).add(1))
        if(hasUpgrade("f",31)) get = get.mul(upgradeEffect("f",31))
        if(player.b.inBorane) get = get.pow(0.66686)
        if(player.c.inExtract) get = get.pow(0.666)
        return get
    },
    temPointBoostH(){//温度点加氢
        let exp = hasUpgrade('h',52) ? 0.4 : 2.386466;
        if (hasMilestone('c', 14)) exp -= 0.3;
        let mult = player.he.temPoint.add(1).pow(exp).add(1);
        if (!hasUpgrade('h', 52)) {
            if(mult.gte(layers.he.temPointEffect1SoftcapStart())) mult = mult.div(layers.he.temPointEffect1SoftcapStart()).root(2).add(layers.he.temPointEffect1SoftcapStart())
            let savemult = powsoftcap(mult,layers.he.temPointEffect1SoftcapStart().mul(1e82),5)
            let root = savemult.log(1e24).max(5)
            mult = powsoftcap(mult,layers.he.temPointEffect1SoftcapStart().mul(1e82),root)
        }
        return mult
    },
    temPointBoostHpower(){//温度点加氢能
        let mult = player.he.temPoint
        if(!hasUpgrade("li",112)) mult = mult.add(1).log(10).add(1).pow(3).add(1)
        if(hasUpgrade("li",112)) mult = pala(player.he.temPoint, player.he.temPoint.add(1).log2().add(1).log2().add(1).floor()).add(1).log2().add(1)
        //if(mult.gte(layers.he.temPointEffect5SoftcapStart())) mult = powsoftcap(mult,layers.he.temPointEffect5SoftcapStart(),five)
        return mult
    },
    temPointBoostPoints(){//温度点加点
        let exp = hasUpgrade('h',52) ? 0.5 : 0.8;
        if (hasMilestone('c', 14)) exp -= 0.1;
        if(hasUpgrade("he",51)) exp += upgradeEffect("he",51)
        let mult = player.he.temPoint.add(1).pow(exp).add(1)
        if (!hasUpgrade('h', 52)) {
            if(mult.gte(layers.he.temPointEffect3SoftcapStart())) mult = mult.div(layers.he.temPointEffect3SoftcapStart()).root(1.5).add(layers.he.temPointEffect3SoftcapStart())
            let savemult = powsoftcap(mult,layers.he.temPointEffect3SoftcapStart().mul("2e58"),3)
            let root = savemult.log(n(1e115).root(3)).max(3)
            mult = powsoftcap(mult,layers.he.temPointEffect3SoftcapStart().mul("2e58"),root)
        }
        return mult
    },
    temPointEffect1SoftcapStart(){//温度点效果1软上限起点
        let start = n(100000)
        if(hasUpgrade("he",43)) start = start.mul(upgradeEffect("he",43))
        return start
    },
    temPointEffect2SoftcapStart(){//温度点效果2软上限起点
        let start = n(1e125)
        if(hasUpgrade("he",43)) start = start.mul(upgradeEffect("he",43))
        return start
    },
    temPointEffect3SoftcapStart(){//温度点效果3软上限起点
        let start = n(1e10)
        if(hasUpgrade("he",52)) start = start.mul(upgradeEffect("he",52))
        return start
    },
    temPointdivHecost(){//温度点减氦价格
        let divt = player.he.temPoint.add(1).root(2).add(1)
        if(hasMilestone("he",6)) divt = divt.pow(4)
        if(hasMilestone("n",1)&&!hasMilestone("c",15)) divt = divt.root(2).pow(player.he.temPoint.add(1).log2().add(1).log2().add(1).log2().add(1))
        if(hasMilestone("c",15)) divt = divt.pow(0.3)
        if (hasUpgrade("b", 23)) {
            return divt;
        }
        savedivt = powsoftcap(divt,layers.he.temPointEffect2SoftcapStart(),five)
        root = savedivt.log(1e36).max(5)
        divt = powsoftcap(divt,layers.he.temPointEffect2SoftcapStart(),root)
        return divt
    },
    temPointdivLicost(){//温度点减锂价格
        let divt = player.he.temPoint
        if(!hasMilestone("he",4)) divt = zero
        if(!hasUpgrade("li",102)) divt = divt.add(1).log(1.7).mul(3)
        if(hasMilestone("he",5)&&!hasUpgrade("li",102)) divt = divt.pow(3)
        if(hasMilestone("he",9)&&!hasUpgrade("li",102)) divt = divt.pow(5)
        if(hasUpgrade("li",102)&&!hasMilestone("he",15)) divt = divt.pow(0.3)
        if(hasMilestone("c",15)) divt = divt.pow(0.2)
        return divt
    },
    temPointEffect6(){//温度点加铍
        let num = player.he.temPoint
        if (!hasUpgrade("o",11)) num = num.div(1e140)
        num = num.add(1).log2().add(1)
        return num
    },
    temPointEffect7(){//温度点加电能上限
        let num = player.he.temPoint
        if (!hasUpgrade("o",12)) num = num.div(1e240)
        num = num.add(1).log10().add(1)
        return num
    },
    temPointEffect8(){//温度点加硼烷产能
        let num = player.he.temPoint
        if (!hasUpgrade("o",13)) num = num.div(1e300)
        num = num.add(1).ln().add(1)
        return num
    },
    temPointEffect9(){//温度点加熵
        let exp = fluorineHeliumCompleted() ? 2 : 1;
        let num = player.he.temPoint
        if (!hasUpgrade("o",14)) num = num.div(1e308)
        num = num.add(1).log2().add(1).log2().add(1).pow(exp).add(1)
        return num
    },
    temPointEffect10(){//温度点加电子
        let num = player.he.temPoint
        num = num.pow(0.001)
        return num
    },
    temPointEffect11(){//温度点加光子
        let num = player.he.temPoint
        num = num.pow(0.0001)
        return num
    },
    temPointEffect12(){//温度点减氖价格
        let num = player.he.temPoint
        num = num.add(1).log2().add(1).log2().add(1)
        return num.pow(num)
    },
    addtemPointUpTime(){//温度点提升时间
        let t = ten
        if(hasUpgrade("li",61)) t = n(60)
        if(hasUpgrade("he",64)) t=t.mul(upgradeEffect("he",64))
        if(hasUpgrade("b",22)) t=t.mul(upgradeEffect("b",22))
        return t
    },
    upTemPointMult(){//温度点提升乘数
        let mult = ten.add(player.he.temPointUpTime.root(2))
        if(hasUpgrade("he",53)) mult = mult.mul(upgradeEffect("he",53))
        if(hasUpgrade("li",61)) mult = mult.mul(upgradeEffect("li",61))
        if(player.he.temPointUpTime.lte(0)) mult = one
        return mult
    },
    update(diff){
        if(!hasUpgrade("he",45))player.he.temperature = n(1.4e32).div(player.he.temPoint.add(2).log(2).pow(2))
        if(hasUpgrade("he",45))player.he.temperature = n(1.4e32).div(player.he.temPoint.add(2).log(2).pow(3))
        if(hasUpgrade("he",63)&&!hasMilestone("n",3))player.he.temperature = n(1.4e32).div(player.he.temPoint.add(100).root(8))
        if(hasMilestone("li",12)&&player.he.autoTemPoint)player.he.temPoint = player.he.temPoint.add(layers.he.temPointGet().mul(diff))
        if(hasUpgrade("p",53))player.he.temPoint = player.he.temPoint.add(layers.he.temPointGet().mul(upgradeEffect("p",53)).mul(diff))
    },
    tabFormat: { 
        "主页": {   
            content: [
                "main-display",
                "prestige-button",   
                ["display-text", 
                    function(){return "你有 <span style='color:#FFFFFF;text-shadow:0 0 10px'>"+format(player.points)+"</span> 中微子"}],
                "buyables",
                ["upgrades",[1,2,3]]
            ],
            unlocked(){return player.he.unlocked}
        },
        "冷却": {
            content: [
                "main-display",
                "prestige-button",   
                ["display-text", 
                    function(){return "你有 <span style='color:#FFFFFF;text-shadow:0 0 10px'> "+format(player.points)+"</span> 中微子"}],
                ["bar","temperature"],["display-text",function(){return "<h4>你有 <span style='color:#FFDD00;text-shadow:0 0 10px'>"+format(player.he.temPoint)+"</span> 温度点（其实就是它们在计算温度）</h4>"}],
                ["display-text",function(){
                    let a = "<h4>"
                    if(hasMilestone("he",1)) {
                        a = a + "温度点效果|蓐收：加成氢 <span style='color:#FF66DD;text-shadow:0 0 10px'> "+format(layers.he.temPointBoostH())+"</span> 倍"
                        if (!hasUpgrade('h', 52) && layers.he.temPointBoostPoints().gte(layers.he.temPointEffect3SoftcapStart())) a = a + "（受软上限限制）"
                        a = a + "<br>"     
                    }       
                    if(hasMilestone("he",2)) {
                        a = a + "温度点效果|句芒：降低氦价格 / <span style='color:#FFBBDD;text-shadow:0 0 10px'> "+format(layers.he.temPointdivHecost())+"</span>"
                        if(!hasUpgrade("b",23) && layers.he.temPointdivHecost().gte(layers.he.temPointEffect2SoftcapStart())) a = a + "（受软上限限制）"
                        a = a + "<br>"
                    }
                    if(hasMilestone("he",3)) {
                        a = a + "温度点效果|共工：加成中微子 <span style='color:#FFFFFF;text-shadow:0 0 10px'> "+format(layers.he.temPointBoostPoints())+"</span> 倍"
                        if (!hasUpgrade('h', 52) && layers.he.temPointBoostPoints().gte(layers.he.temPointEffect3SoftcapStart())) a = a + "（受软上限限制）"
                        a = a + "<br>"     
                    }  
                    if(hasMilestone("he",4)) {
                        a = a + "温度点效果|祝融：降低锂价格 / <span style='color:#DD0033;text-shadow:0 0 10px'> "+format(layers.he.temPointdivLicost().add(1))+"</span>"
                        a = a + "<br>"     
                    }     
                    if(hasMilestone("he",8)) {
                        a = a + "温度点效果|后土：加成氢能 <span style='color:#FF66DD;text-shadow:0 0 10px'> "+format(layers.he.temPointBoostHpower())+"</span> 倍"
                        //if(layers.he.temPointBoostHpower().gte(layers.he.temPointEffect5SoftcapStart())) a = a + "（已达软上限）"
                        a = a + "<br>"     
                    }  
                    if(hasMilestone("he",10)) {
                        a = a + "温度点效果|天吴：加成铍 <span style='color:#55CC77;text-shadow:0 0 10px'> "+format(layers.he.temPointEffect6())+"</span> 倍"
                        //if(layers.he.temPointEffect6().gte(layers.he.temPointEffect6SoftcapStart())) a = a + "（受软上限限制）"
                        a = a + "<br>"     
                    }   
                    if(hasMilestone("he",11)) {
                        a = a + "温度点效果|玄冥：加成电能上限 <span style='color:#DDDD33;text-shadow:0 0 10px'> "+format(layers.he.temPointEffect7())+"</span> 倍"
                        a = a + "<br>"     
                    }
                    if(hasMilestone("he",12)) {
                        a = a + "温度点效果|强良：加成硼烷产能 <span style='color:#992222;text-shadow:0 0 10px'> "+format(layers.he.temPointEffect8())+"</span> 倍"
                        a = a + "<br>"     
                    }
                    if(hasMilestone("he",13)) {
                        a = a + "温度点效果|翕兹：加成熵 <span style='color:#555555;text-shadow:0 0 10px'> "+format(layers.he.temPointEffect9())+"</span> 倍"
                        a = a + "<br>"     
                    }
                    if(hasMilestone("he",14)) {
                        a = a + "温度点效果|帝江：加成电子 <span style='color:#3F3FFF;text-shadow:0 0 10px'> "+format(layers.he.temPointEffect10())+"</span> 倍"
                        a = a + "<br>"     
                    }
                    if(hasMilestone("he",16)) {
                        a = a + "温度点效果|烛九阴：加成光子 <span style='color:#FFFF7F;text-shadow:0 0 10px'> "+format(layers.he.temPointEffect11())+"</span> 倍"
                        a = a + "<br>"     
                    }
                    if(hasMilestone("he",17)) {
                        a = a + "温度点效果|奢比尸：降低氖价格 / <span style='color:#FF6600;text-shadow:0 0 10px'> "+format(layers.he.temPointEffect12())+"</span> "
                        a = a + "<br>"     
                    }
                    return a + "</h4>"  
                }],"clickables",["upgrades",[4,5,6,7]],
            ],
            buttonStyle: {'border-color': '#FFDD00'},
            unlocked(){return hasMilestone("li",5)}
        },
        "里程碑": {   
            content: [
                "main-display",
                "prestige-button",   
                ["display-text", 
                    function(){return "你有 <span style='color:#FFFFFF;text-shadow:0 0 10px'>"+format(player.points)+"</span> 中微子"}],
                ["display-text",function(){return "你的氦现在的温度是 <span style='color:#FFDD00;text-shadow:0 0 10px'>"+format(player.he.temperature)+"</span>"}],"milestones"
            ],
            buttonStyle: {'border-color': '#FFDD00'},
            unlocked(){return hasUpgrade("he",41)}
        },
    }, 
    style: {
        background: "linear-gradient(135deg, #000000, #3F1F3F)",
        minHeight: "100vh"
    },
})
/*
ll    挂机[]
ll
ll               i1
ll
ll               ii           锂P锂E锂I锂T锂-----------------------------------------------------------------------------------------
ll               ii
lllllllllll      ii
*/
addLayer("li", {
    name: "li",
    symbol: "Li",
    position: 2,
    branches: ["h"],
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        autoReset: true,
        electricityCap: new Decimal(100),
        currentElectricity: zero,
        hPowerConsumingPercentage: zero,//0-10%,当小于等于0时就是不填充
        confirmRespec: false,
        confirmTime: zero,
        researchPoint: zero,
    }},
    color: "#DD0033",
    requires: new Decimal(1e24),
    resource: "锂",
    baseResource: "氢",
    baseAmount() {return player.h.points},
    type: "static",
    marked(){ return fluorineLithiumCompleted()
        ? { symbol: "F", color: "#7FFF3F" }
        : false; },
    exponent() {
        let exp = 1.8;
        if (hasUpgrade("he", 65)) {
            exp -= upgradeEffect("he", 65);
        }
        return Math.max(exp, 0.1);
    },
    gainMult() {
        let mult = one
        if(hasMilestone("he",3)) mult = mult.div(layers.he.temPointdivLicost().add(1))
        if(hasUpgrade("li",51)) mult = mult.div(upgradeEffect("li",51))
        if(hasUpgrade("li",72)) mult = mult.div(upgradeEffect("li",72))
        if(hasUpgrade("li",114)) mult = mult.div(upgradeEffect("li",114))
        if(hasMilestone("be",1)) mult = mult.div(2)
        if(hasAchievement('a', 22)) mult = mult.div(achievementEffect('a',22))
        if(hasUpgrade("p",73)) mult = mult.div(upgradeEffect("p",73))
        if(hasUpgrade("p",75)) mult = mult.div(upgradeEffect("p",75))
        if(hasUpgrade("b",12)) mult = mult.div(upgradeEffect("b",12))
        if(hasUpgrade("b",42)) mult = mult.div(upgradeEffect("b",42))
        if(hasMilestone("c",6)) mult = mult.div(player.c.entropy.pow(player.c.entropy.add(1).ln().add(1)))
        if(hasUpgrade("o",33)) mult = mult.div(upgradeEffect("o",33))
        if(hasUpgrade("o",34)) mult = mult.div(upgradeEffect("p",96))
        if(hasUpgrade("f",12)) mult = mult.div(upgradeEffect("f",12))
        if(hasMilestone("ne",5)) mult = mult.div(getBuyableAmount("ne", 22).add(1).pow(getBuyableAmount("ne", 22).mul(player.ne.points)))
        return mult
    },
    gainExp() {
        let exp = one
        return exp
    },
    row: 1,
    hotkeys: [
        {key: "l", description: "L: 进行一次锂重置", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return hasUpgrade("he",34)||player.li.unlocked},
    resetsNothing() {return hasAchievement("a",15)},
    autoPrestige() {return hasMilestone("be",2)&&player.li.autoReset},
    canBuyMax() {return hasMilestone("be",2)},
    upgrades:{
        11:{
            title:"锂原子",
            description:"翻七倍中微子获取。",
            effect(){
                let effect = n(7)
                if(hasUpgrade("li",12)) effect = effect.mul(upgradeEffect("li",12))
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(1),
            unlocked(){return player.li.unlocked},
        },
        12:{
            title:"锂原子核",
            description:"翻八倍 锂原子 效果。",
            effect(){
                let effect = n(8)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(3),
            unlocked(){return player.li.unlocked},
        },
        13:{
            title:"锂-6",
            description:"解锁锂的第五个效果。",
            cost: new Decimal(40),
            unlocked(){return hasUpgrade("he",14)||hasUpgrade("li",[this.id])},
        },
        14:{
            title:"锂-7",
            description:"解锁锂的第六个效果。",
            cost: new Decimal(41),
            unlocked(){return hasUpgrade("he",14)||hasUpgrade("li",[this.id])},
        },
        21:{
            title:"研究",
            description:"解锁锂研究。",
            cost: new Decimal(24),
            unlocked(){return hasMilestone("be",1)},
        },
        22:{
            title:"负离子化",
            description:"解锁锂的第八个效果。",
            cost: new Decimal(116),
            unlocked(){return hasUpgrade("p",95)},
        },
        23:{
            title:"氮化锂",
            description:"大幅加强锂的第非四的倍数个效果。",
            cost: new Decimal(117),
            unlocked(){return hasUpgrade("li",22)},
        },
        24:{
            title:"焰色反应",
            description:"解锁锂的第九个效果。",
            cost: new Decimal(119),
            unlocked(){return hasUpgrade("li",23)},
        },
        31:{
            title:"研究-11",
            description:"解锁下列研究树的第二与第三行。",
            cost: new Decimal(3),
            unlocked(){return hasUpgrade("li",21)},
            currencyDisplayName:"研究点",
            currencyInternalName:"researchPoint",
            currencyLayer:"li",
        },
        32:{
            title:"研究-sp1",
            description:"你可以同时购买 研究 21,22,31,32。",
            cost: new Decimal(1),
            unlocked(){return hasUpgrade("li",52)},
            currencyDisplayName:"研究点",
            currencyInternalName:"researchPoint",
            currencyLayer:"li",
        },
        41:{
            title:"研究-21",
            description:" 锂加成电能。",
            cost: new Decimal(1),
            effect(){
                let effect = player.li.points.add(1).root(2)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return hasUpgrade("li",31)},
            currencyDisplayName:"研究点",
            currencyInternalName:"researchPoint",
            currencyLayer:"li",
            canAfford(){
                let canbuy = hasUpgrade("li",31)
                if(hasUpgrade("li",42)) canbuy = false
                if(hasUpgrade("li",32)) canbuy = hasUpgrade("li",31)
                return canbuy
            },
        },
        42:{
            title:"研究-22",
            description:" 锂加成氢能。",
            cost: new Decimal(3),
            effect(){
                let effect = player.li.points.add(1).pow(20)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return hasUpgrade("li",31)},
            currencyDisplayName:"研究点",
            currencyInternalName:"researchPoint",
            currencyLayer:"li",
            canAfford(){
                let canbuy = hasUpgrade("li",31)
                if(hasUpgrade("li",41)) canbuy = false
                if(hasUpgrade("li",32)) canbuy = hasUpgrade("li",31)
                return canbuy
            },
        },
        51:{
            title:"研究-31",
            description:" 电能降低锂价格。",
            cost: new Decimal(4),
            effect(){
                let effect = player.li.currentElectricity
                if(!hasUpgrade("o",23)) effect = effect.add(1).pow(6).add(1)
                if(hasUpgrade("o",23)) effect = effect.add(1).pow(player.li.currentElectricity.add(1).log2().add(1).log2().add(1)).add(1)
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            unlocked(){return hasUpgrade("li",31)},
            currencyDisplayName:"研究点",
            currencyInternalName:"researchPoint",
            currencyLayer:"li",
            canAfford(){
                let canbuy = hasUpgrade("li",41)
                if(hasUpgrade("li",42)) canbuy = false
                if(hasUpgrade("li",32)) canbuy = hasUpgrade("li",41)
                return canbuy
            },
        },
        52:{
            title:"研究-32",
            description:" 锂研究点购买量提升电池容量上限，并解锁一个电可购买与一个研究升级。",
            cost: new Decimal(3),
            effect(){
                let effect = new Decimal(1.7)
                if(!hasUpgrade("li",113)) effect = effect.pow(getBuyableAmount("li",11))
                if(hasUpgrade("li",113)) effect = effect.sub(0.2).pow(getBuyableAmount("li",11).add(getBuyableAmount("li",12)).add(getBuyableAmount("li",13)).add(getBuyableAmount("li",14)))
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return hasUpgrade("li",31)},
            currencyDisplayName:"研究点",
            currencyInternalName:"researchPoint",
            currencyLayer:"li",
            canAfford(){
                let canbuy = hasUpgrade("li",42)
                if(hasUpgrade("li",41)) canbuy = false
                if(hasUpgrade("li",32)) canbuy = hasUpgrade("li",42)
                return canbuy
            },        
        },
        61:{
            title:"研究-41",
            description:"加成提升冷却氦时间上限 50 s，且加成时间加成效果，并让你可以一直点击提升冷却氦。",
            cost: new Decimal(10),
            effect(){
                let effect = player.he.temPointUpTime.pow(3).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return hasMilestone("be",3)},
            currencyDisplayName:"研究点",
            currencyInternalName:"researchPoint",
            currencyLayer:"li",
            canAfford(){
                let canbuy = hasUpgrade("li",51)||hasUpgrade("li",52)
                return canbuy
            },        
        },
        62:{
            title:"研究-42",
            description:"研究点的计算公式更改为乘算。",
            cost: new Decimal(15),
            unlocked(){return hasUpgrade("be",14)},
            currencyDisplayName:"研究点",
            currencyInternalName:"researchPoint",
            currencyLayer:"li",
            canAfford(){
                let canbuy = hasUpgrade("li",51)||hasUpgrade("li",52)
                return canbuy
            },
            onPurchase: function() {
                player.li.researchPoint = layers.li.totalResearchPoints();
            }
        },
        71:{
            title:"研究-51",
            description:"解锁新的电子升级，且 绿石科技 效果更改为基于总研究点。",
            cost: new Decimal(1370),
            unlocked(){return hasUpgrade("li",62)},
            currencyDisplayName:"研究点",
            currencyInternalName:"researchPoint",
            currencyLayer:"li",
            canAfford(){
                let canbuy = hasUpgrade("li",62)
                return canbuy
            },        
        },
        72: {
            title: "研究-52",
            description: "总研究点降低氦与锂的价格。",
            cost: new Decimal(1810),
            unlocked() { return hasUpgrade("li", 62); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            effect() {
                if(hasMilestone("c",7)) {
                    return one
                } else {
                return layers.li.totalResearchPoints().add(1);
                }
            },
            effectDisplay() { return "/" + format(this.effect()); },
            canAfford() {
                return hasUpgrade("li", 62);
            },
        },
        81:{
            title:"研究-61",
            description:"氢加成电子。",
            cost: new Decimal(2100),
            unlocked(){return hasUpgrade("li",71)&&hasUpgrade("li",72) },
            effect(){
                let effect = player.h.points.add(1).log2().add(1).log2().add(1).floor();
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            currencyDisplayName:"研究点",
            currencyInternalName:"researchPoint",
            currencyLayer:"li",
            canAfford(){
                let canbuy = hasUpgrade("li",71)&&hasUpgrade("li",72);
                return canbuy
            },        
        },
        82: {
            title: "研究-62",
            description: "总研究点加成温度点。",
            cost: new Decimal(1400),
            unlocked() { return hasUpgrade("li",71)&&hasUpgrade("li",72); },
            effect() {
                if(hasMilestone("c",7)) {
                    return one
                } else {
                return layers.li.totalResearchPoints().add(1);
                }
            },
            effectDisplay() { return "x" + format(this.effect()); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            canAfford() {
                return hasUpgrade("li",71)&&hasUpgrade("li",72);
            },
        },
        91: {
            title: "研究-71",
            description: "总研究点降低硼价格。",
            cost: new Decimal(2000),
            effect() {
                if(hasMilestone("c",7)) {
                    return one
                } else {
                return layers.li.totalResearchPoints().add(1);
                }
            },
            effectDisplay() { return "/" + format(this.effect()); },
            unlocked() { return hasUpgrade("li", 81) && hasUpgrade("li", 82); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            canAfford() {
                return hasUpgrade("li", 81) && hasUpgrade("li", 82);
            },
        },
        92: {
            title: "研究-72",
            description: "总研究点加成氢能。",
            cost: new Decimal(13500),
            effect() {
                if(hasMilestone("c",7)) {
                    return one
                } else {
                return layers.li.totalResearchPoints().add(1);
                }
            },
            effectDisplay() { return "x" + format(this.effect()); },
            unlocked() { return hasUpgrade("li", 81) && hasUpgrade("li", 82); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            canAfford() {
                return hasUpgrade("li", 81) && hasUpgrade("li", 82);
            },
        },
        101: {
            title: "研究-a1",
            description: "优化 电子加速 和 电子加速 II 的公式。",
            cost: new Decimal(200000),
            unlocked() { return hasUpgrade("li", 91) && hasUpgrade("li", 92); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            canAfford() {
                return hasUpgrade("li", 91) && hasUpgrade("li", 92);
            },
        },
        102: {
            title: "研究-b1",
            description: "更进一步加成 温度点效果|祝融。",
            cost: new Decimal(500000),
            unlocked() { return hasUpgrade("li", 91) && hasUpgrade("li", 92); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            canAfford() {
                return hasUpgrade("li", 91) && hasUpgrade("li", 92);
            },
        },
        103: {
            title: "研究-c1",
            description: "电能上限始终等于电能每秒产量。",
            cost: new Decimal(325000000),
            unlocked() { return hasUpgrade("li", 91) && hasUpgrade("li", 92); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            canAfford() {
                return hasUpgrade("li", 91) && hasUpgrade("li", 92);
            },
        },
        104: {
            title: "研究-d1",
            description: "大幅加成锂的第七个效果。",
            cost: new Decimal(6767670),
            unlocked() { return hasUpgrade("li", 91) && hasUpgrade("li", 92); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            canAfford() {
                return hasUpgrade("li", 91) && hasUpgrade("li", 92);
            },
        },
        111: {
            title: "研究-a2",
            description: "移除 粒子加速器|原初 的第一个软上限。",
            cost: new Decimal(3200000),
            unlocked() { return hasUpgrade("li", 101); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            canAfford() {
                return hasUpgrade("li", 101);
            },
        },
        112: {
            title: "研究-b2",
            description: "加成 温度点效果|后土，并进一步优化氢气球和氦气球的公式。",
            cost: new Decimal(40000000),
            unlocked() { return hasUpgrade("li", 102); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            canAfford() {
                return hasUpgrade("li", 102);
            },
        },
        113: {
            title: "研究-c2",
            description: "削弱 研究-32 的基础，但让后三种研究点也可以加成 研究-32 的效果。",
            cost: new Decimal(1.25e9),
            unlocked() { return hasUpgrade("li", 103); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            canAfford() {
                return hasUpgrade("li", 103);
            },
        },
        114: {
            title: "研究-d2",
            description: "大幅加成锂的第三个效果，并让铍降低锂价格。",
            cost: new Decimal(50000000),
            effect() {
                return player.be.points.add(1);
            },
            effectDisplay() { return "/" + format(this.effect()); },
            unlocked() { return hasUpgrade("li", 104); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            canAfford() {
                return hasUpgrade("li", 104);
            },
        },
        121: {
            title: "研究-sp2",
            description: "不消耗资源，自动并批量购买前四种研究点。",
            cost: new Decimal(1e10),
            unlocked() { return hasUpgrade("li", 111)&&hasUpgrade("li", 112)&&hasUpgrade("li", 113)&&hasUpgrade("li", 114); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            canAfford() {
                return hasUpgrade("li", 111)&&hasUpgrade("li", 112)&&hasUpgrade("li", 113)&&hasUpgrade("li", 114);
            },
        },
        131: {
            title: "研究-81",
            description: "硼加成铍。",
            cost: new Decimal(1),
            effect() {
                return player.b.points.pow(player.b.points);
            },
            effectDisplay() { return "x" + format(this.effect()); },
            unlocked() { return hasUpgrade("li", 121); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            canAfford() {
                return hasUpgrade("li", 121);
            },
        },
        141: {
            title: "研究-91",
            description: "优化 CCB 的公式。",
            cost: new Decimal(1.2e10),
            unlocked() { return hasUpgrade("li", 131); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            canAfford() {
                return hasUpgrade("li", 131);
            },
        },
        142: {
            title: "研究-92",
            description: "铍加成光子。",
            cost: new Decimal(1e10),
            effect() {
                return player.be.points.pow(0.001).floor();
            },
            effectDisplay() { return "x" + format(this.effect()); },
            unlocked() { return hasUpgrade("li", 131); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            canAfford() {
                return hasUpgrade("li", 131);
            },
        },
        151: {
            title: "研究-101",
            description: "自动购买粒子加速器|核心（不消耗资源），并优化锂的第五个效果的公式。",
            cost: new Decimal(4e10),
            unlocked() { return hasUpgrade("li", 141); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            canAfford() {
                return hasUpgrade("li", 141);
            },
        },
        152: {
            title: "研究-102",
            description: "优化 稳定粒子 和 导电金属 的公式，且电子降低硼价格，并解锁新的超越升级。",
            cost: new Decimal(5e10),
            unlocked() { return hasUpgrade("li", 141)&&hasUpgrade("li", 142); },
            effect() {
                return player.p.electrons.add(1).pow(3).add(1);
            },
            effectDisplay() { return "/" + format(this.effect()); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            canAfford() {
                return hasUpgrade("li", 141)&&hasUpgrade("li", 142);
            },
        },
        153: {
            title: "研究-103",
            description: "锂的第非三，四，七个效果也加成碳。",
            cost: new Decimal(3e10),
            unlocked() { return hasUpgrade("li", 142); },
            currencyDisplayName: "研究点",
            currencyInternalName: "researchPoint",
            currencyLayer: "li",
            canAfford() {
                return hasUpgrade("li", 142);
            },
        },
    },
    buyables:{
        11:{
            title: "锂研究点",
            cost(x) {
                let a = x.mul(2).add(20)
                return a
            },
            display() {
                if (lithiumDisabled()) return "研究点已被禁用。";
                return "价格：<span style='color:#553333;text-shadow:0 0 10px'>"+format(this.cost(),0)+"</span> 锂<br>当前数量：<span style='color:#553333;text-shadow:0 0 10px'>"+format(getBuyableAmount("li",11),0)+"</span>";
            },
            canAfford() {
                if (lithiumDisabled()) return false;
                return player.li.points.gte(this.cost());
            },
            buy() {
                let oldTotal = layers.li.totalResearchPoints();
                player.li.points = player.li.points.sub(this.cost());
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1));
                let newTotal = layers.li.totalResearchPoints();
                player.li.researchPoint = player.li.researchPoint.add(newTotal.sub(oldTotal));
            },
            unlocked(){return hasMilestone("be",1)},
            style() { return { 'background-color': this.canAfford()?"#DD0033":"#BF8F8F" }},
        },
        12:{
            title: "电研究点",
            cost(x) {
                let a = three.pow(x.add(2))
                return a
            },
            display() {
                if (lithiumDisabled()) return "研究点已被禁用。";
                return "价格：<span style='color:#666611;text-shadow:0 0 10px'>"+format(this.cost(),0)+"</span> 电能<br>当前数量：<span style='color:#666611;text-shadow:0 0 10px'>"+format(getBuyableAmount("li",12),0)+"</span>";
            },
            canAfford() {
                if (lithiumDisabled()) return false;
                return player.li.currentElectricity.gte(this.cost());
            },
            buy() {
                let oldTotal = layers.li.totalResearchPoints();
                player.li.currentElectricity = player.li.currentElectricity.sub(this.cost());
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1));
                let newTotal = layers.li.totalResearchPoints();
                player.li.researchPoint = player.li.researchPoint.add(newTotal.sub(oldTotal));
            },
            unlocked(){return hasMilestone("be",1)},
            style() { return { 'background-color': this.canAfford()?"#DDDD33":"#BF8F8F"}},
        },
        13:{
            title: "石研究点",
            cost(x) {
                let a = two.pow(x.add(1))
                return a
            },
            display() {
                if (lithiumDisabled()) return "研究点已被禁用。";
                return "价格: <span style='color:#117777;text-shadow:0 0 10px'>"+format(this.cost(),0)+"</span> 转生宝石<br>当前数量：<span style='color:#117777;text-shadow:0 0 10px'>"+format(getBuyableAmount("li",13),0)+"</span>";
            },
            canAfford() {
                if (lithiumDisabled()) return false;
                return player.be.prestiGems.gte(this.cost());
            },
            buy() {
                let oldTotal = layers.li.totalResearchPoints();
                player.be.prestiGems = player.be.prestiGems.sub(this.cost());
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1));
                let newTotal = layers.li.totalResearchPoints();
                player.li.researchPoint = player.li.researchPoint.add(newTotal.sub(oldTotal));
            },
            unlocked(){return hasUpgrade("be",13)},
            style() { return { 'background-color': this.canAfford()?"#3FFFFF":"#BF8F8F"}},
        },
        14:{
            title: "光研究点",
            cost(x) {
                let base = four
                if(hasMilestone("ne",3)) base = base.sub(2)
                let a = base.pow(x.add(0.5))
                return a
            },
            display() {
                if (lithiumDisabled()) return "研究点已被禁用。";
                return "价格: <span style='color:#337733;text-shadow:0 0 10px'>"+format(this.cost(),0)+"</span> 光波<br>当前数量：<span style='color:#337733;text-shadow:0 0 10px'>"+format(getBuyableAmount("li",14),0)+"</span>";
            },
            canAfford() {
                if (lithiumDisabled()) return false;
                return player.p.waves.gte(this.cost());
            },
            buy() {
                let oldTotal = layers.li.totalResearchPoints();
                player.p.waves = player.p.waves.sub(this.cost());
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1));
                let newTotal = layers.li.totalResearchPoints();
                player.li.researchPoint = player.li.researchPoint.add(newTotal.sub(oldTotal));
            },
            unlocked(){return hasUpgrade("p",81)},
            style() { return { 'background-color': this.canAfford()?"#7FFF7F":"#BF8F8F"}},
        },
        31: {
            title: "电容增幅",
            cost(x) {
                let a = four.pow(x.add(3))
                return a
            },
            display() { 
                if (hasMilestone("c", 3)) return "电容增幅已被移除。";
                return "重置所有电能，加成电能上限。<br>价格：" + format(this.cost()) + "电能<br>当前数量：" + format(getBuyableAmount(this.layer, this.id)) + "<br>当前效果：" + format(this.effect()) + "x<br>上限数量：" + format(this.purchaseLimit())
            },
            effect(x){
                if (hasMilestone("c", 3)) return one;
                let eff = x.add(1).pow(2)
                return eff
            },
            canAfford() { 
                if (hasMilestone("c", 3)) return false;
                return player.li.currentElectricity.gte(this.cost()) 
            },
            buy() {
                player.li.currentElectricity = zero
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit() {
                if (hasUpgrade("p", 82)) {
                    return new Decimal(Infinity);
                }
                return new Decimal(40);
            },
            unlocked(){ 
                return hasUpgrade("li",52);
            },
        }
    },
    clickables:{
        11:{
            title() {return player.li.confirmRespec?"如果你确定重新分配锂研究点，请再次点击（5秒后自动取消）":"点击两次（防手滑）此按钮以重新分配锂研究点，但同时使电量清零"},
            unlocked() {return hasMilestone("be",1)},
            canClick() {return true},
            onClick() {
                if (player.li.confirmRespec) {
                    player.li.currentElectricity = zero;
                    player.li.confirmRespec = false;
                    
                    let U = [31,32,41,42,51,52,61,62,71,72,81,82,91,92,101,102,103,104,111,112,113,114,121,131,141,142,151,152,153];
                    for (let id in U) {
                        if (hasUpgrade("li", U[id])) {
                            player.li.upgrades.splice(player.li.upgrades.indexOf(U[id]), 1);
                        }
                    }
                    
                    player.li.researchPoint = layers.li.totalResearchPoints();
                    
                } else {
                    player.li.confirmRespec = true;
                    player.li.confirmTime = player.li.resetTime;
                }
            },
            style() { return { 'background-color': player.li.confirmRespec?"#FFFFFF":"#BFBFBF" } },
        },
    },
    bars:{
        battery1: {
            direction: UP,
            width: 80,
            height: 200,
            fillStyle: {'background-color' : "#888888"},
            display(){
                return "锂电池<br>" + format(player.li.currentElectricity) + " / " + format(layers.li.getElectricityCap()) + "<br> ( " + format(this.progress().mul(100),1) + " %)"
            },
            req(){ return layers.li.getElectricityCap()},
            progress() {
                let estimatedProgress = player.li.currentElectricity.div(this.req())
                return estimatedProgress
            },
            unlocked(){return hasMilestone("be",1)},
        },
    },
    milestones:{
        1:{
            requirementDescription: "1 锂 & 锂原子",
            effectDescription: "自动重置氦，并让氦不再重置任何东西。",
            done(){return player.li.points.gte(1)&&hasUpgrade("li",11)},
            unlocked(){return player.li.unlocked},
        },
        2:{
            requirementDescription: "2 锂",
            effectDescription: "爆炸氢气球的时间始终为最大值。",
            done(){return player.li.points.gte(2)&&this.unlocked()},
            unlocked(){return hasMilestone("li",1)},
        },
        3:{
            requirementDescription: "3 锂",
            effectDescription: "自动购买氢升级，并自动获取重置时的 1% 氢 /s。",
            done(){return player.li.points.gte(3)},
            unlocked(){return hasMilestone("li",2)},
        },
        4:{
            requirementDescription: "4 锂",
            effectDescription: "最大重置氦，并自动购买氦升级。",
            done(){return player.li.points.gte(4)},
            unlocked(){return hasMilestone("li",3)},
        },
        5:{
            requirementDescription: "5 锂",
            effectDescription: "爆炸氦气球的时间始终为最大值，并解锁更多氦层内容。",
            done(){return player.li.points.gte(5)},
            unlocked(){return hasMilestone("li",4)},
        },
        6:{
            requirementDescription: "6 锂",
            effectDescription: "自动获取转化时的 10% 氢能 /s，并免费自动获取气球。", 
            done(){return player.li.points.gte(6)},
            unlocked(){return hasMilestone("li",5)},
        },
        7:{
            requirementDescription: "7 锂",
            effectDescription: "免费自动获取氦气球，且自动购买氦层可购买，并解锁锂的第四个效果。",
            done(){return player.li.points.gte(7)},
            unlocked(){return hasMilestone("li",6)},
        },
        8:{
            requirementDescription: "8 锂",
            effectDescription: "且自动获取重置时的 100% 氢 /s，并解锁温度点升级。",
            done(){return player.li.points.gte(8)},
            unlocked(){return hasMilestone("li",7)},
        },
        9:{
            requirementDescription: "9 锂",
            effectDescription: "优化锂的第四个效果的公式。",
            done(){return player.li.points.gte(9)},
            unlocked(){return hasMilestone("li",8)},
        },
        10:{
            requirementDescription: "10 锂",
            effectDescription: "自动购买前两个粒子加速器。",
            done(){return player.li.points.gte(10)},
            unlocked(){return hasMilestone("li",9)},
        },
        11:{
            requirementDescription: "11 锂",
            effectDescription: "解锁更多中微子升级。",
            done(){return player.li.points.gte(11)},
            unlocked(){return hasMilestone("li",10)},
        },
        12:{
            requirementDescription: "12 锂",
            effectDescription: "自动获取点击时的 100% 温度点 /s。",
            done(){return player.li.points.gte(12)},
            unlocked(){return hasMilestone("li",11)},
        },
    },
    //rainbow
    magic(){
        let random = player.li.resetTime % 2
        if     (random<0.2)return "0F7F7F"
        else if(random<0.4)return "0F8F9F"
        else if(random<0.6)return "1F9FAF"
        else if(random<0.8)return "1FAFBF"
        else if(random < 1)return "2FAFCF"
        else if(random<1.2)return "1F9FBF"
        else if(random<1.4)return "1F7FAF"
        else if(random<1.6)return "1F6F9F"
        else if(random<1.8)return "0F6F8F"
        else return "0F7F8F"
    },
    rainbow(speed=1){
        let random = (player.li.resetTime/2*speed) % 0.49
        if     (random<0.07)return "FF0000"
        else if(random<0.14)return "FF7F00"
        else if(random<0.21)return "FFFF00"
        else if(random<0.28)return "00FF00"
        else if(random<0.35)return "00FFFF"
        else if(random<0.42)return "3F3FFF"
        else return "FF00FF"
    },
    LiboostH(){//锂加氢
        if (lithiumDisabled()) return one;
        let mult = player.li.points
        if (!hasUpgrade("li",23)) mult = mult.add(1).pow(2).add(1)
        if (hasUpgrade("li",23)) mult = mult.add(1).pow(6).add(1)
        if (fluorineLithiumCompleted()) mult = mult.mul(10)
        return mult
    }, 
    LiboostHpower(){//锂加氢能
        if (lithiumDisabled()) return one;
        let mult = player.li.points
        if (!hasUpgrade("li",23)) mult = mult.add(1)
        if (hasUpgrade("li",23)) mult = mult.add(1).pow(4.5).add(1)
        if (fluorineLithiumCompleted()) mult = mult.mul(10)
        return mult
    }, 
    LidivHecost(){//锂减氦价格
        if (lithiumDisabled()) return one;
        if (hasUpgrade('li', 114)&&hasMilestone("c",16)) return n(1.5).pow(player.li.points.add(1).pow(1.5).add(1)).add(1);
        else if (hasUpgrade('li', 114)) return two.pow(player.li.points.add(1).pow(2).add(1)).add(1);
        let divt = player.li.points
        if (!hasUpgrade("li",23)) divt = divt.add(1).pow(1.5).add(1)
        if (hasUpgrade("li",23)) divt = divt.add(1).pow(10).add(1)
        if (fluorineLithiumCompleted()) divt = divt.mul(10)
        return divt
    },
    LiboostTemPoint(){//加温度点
        if (lithiumDisabled()) return one;
        if (hasUpgrade('c', 12)) return player.li.points.add(1).pow(player.li.points).add(1);
        let mult = five.pow(player.li.points.sub(6).max(0));
        if (hasMilestone('li', 9)) mult = ten.pow(player.li.points.sub(6).max(0));
        if (fluorineLithiumCompleted()) mult = mult.mul(10)
        return mult;
    },
    LiboostPoints(){//锂加中微子
        if (lithiumDisabled()) return one;
        if (hasUpgrade('li', 151)) return player.li.points.add(1).pow(player.li.points.add(1).log2().add(1)).add(1);
        let mult = player.li.points
        if (!hasUpgrade("li",23)) mult = mult.add(1).pow(2.5).add(1)
        if (hasUpgrade("li",23)) mult = mult.add(1).pow(8).add(1)
        if (fluorineLithiumCompleted()) mult = mult.mul(10)
        return mult
    },
    LiboostElectrons(){//锂加电子
        if (lithiumDisabled()) return one;
        let mult = player.li.points
        if (!hasUpgrade("li",23)) mult = mult.add(1).pow(0.5).add(1).floor()
        if (hasUpgrade("li",23)) mult = mult.add(1).pow(2).add(1).floor()
        if (fluorineLithiumCompleted()) mult = mult.mul(10)
        return mult
    },
    LiboostBe(){//锂加铍
        if (lithiumDisabled()) return one;
        if (hasUpgrade('li', 104)) return player.li.points.add(1).factorial().add(1);
        let mult = player.li.points
        if (!hasUpgrade("li",23)) mult = mult.add(1).pow(0.1).add(1)
        if (hasUpgrade("li",23)) mult = mult.add(1).pow(3).add(1)
        if (fluorineLithiumCompleted()) mult = mult.mul(10)
        return mult
    },
    LiboostCap(){//锂加电能上限
        if (lithiumDisabled()) return one;
        let mult = player.li.points.add(1)
        if (fluorineLithiumCompleted()) mult = mult.mul(10)
        return mult
    },    
    LiboostPhotons(){//锂加光子
        if (lithiumDisabled()) return one;
        let mult = player.li.points.add(1).pow(0.5).add(1).floor()
        if (fluorineLithiumCompleted()) mult = mult.mul(10)
        return mult
    },
    getElectricityCap(){//获取电量上限
        if (hasUpgrade("li", 103)) return layers.li.electricityGain();
        let capacity = new Decimal(100);
        if (hasUpgrade("p", 84)) capacity = capacity.mul(getBuyableAmount("c", 11).add(1));
        if(hasMilestone("he",11)) capacity = capacity.mul(layers.he.temPointEffect7());
        if(hasUpgrade("h",25)) capacity = capacity.mul(upgradeEffect("h",25));
        if(hasUpgrade("he",62)) capacity = capacity.mul(upgradeEffect("he",62));
        if(hasUpgrade("li",52)) capacity = capacity.mul(upgradeEffect("li",52));
        if(getBuyableAmount("li",31)) capacity = capacity.mul(buyableEffect("li",31));
        if(hasAchievement('a',23)) capacity = capacity.mul(achievementEffect('a',14));
        if(hasUpgrade("be",24)) capacity = capacity.mul(upgradeEffect("be",24));
        if(hasUpgrade("b",31)) capacity = capacity.mul(upgradeEffect("b",31));
        if(hasUpgrade("li",22)) capacity = capacity.mul(layers.li.LiboostCap());
        if(hasMilestone("c",3)) capacity = capacity.mul(player.c.oil.mul(2));
        if(hasUpgrade("p",78)) capacity = capacity.mul(upgradeEffect("p",78));
        if(player.b.inBorane) capacity = capacity.pow(0.66686);
        if(player.c.inExtract) capacity = capacity.pow(0.666)
        return capacity
    },
    canGainElectricity(){
        return player.h.power.gte(1e60) && player.li.hPowerConsumingPercentage > 0
    },
    electricityGain(){//获取每秒的电量加成
        if(!layers.li.canGainElectricity()) return zero
        let gain = player.h.power.mul(player.li.hPowerConsumingPercentage).div(1e60).add(1).pow(0.25).add(1)
        if(hasUpgrade("li",52)) gain = gain.mul(upgradeEffect("li",52))
        if(hasUpgrade("li",41)) gain = gain.mul(upgradeEffect("li",41))
        if(hasUpgrade("h",35)) gain = gain.mul(upgradeEffect("h",25))
        return gain
    },
    researchPointMax() {
        return layers.li.totalResearchPoints();
    },
    totalResearchPoints() {
        let li = getBuyableAmount("li", 11);
        let dian = getBuyableAmount("li", 12);
        let shi = getBuyableAmount("li", 13);
        let guang = getBuyableAmount("li", 14);
        let base;
        if (hasUpgrade("li", 62)) {
            let types = [li, dian, shi];
            if (hasUpgrade("p", 81)) {
                types.push(guang);
            }
            base = one;
            for (let i = 0; i < types.length; i++) {
                base = base.mul(types[i]);
            }
        } else {
            base = li.add(dian).add(shi).add(guang);
        }
        let extra = zero;
        return base.add(extra);
    },
    freeBatchBuyResearchPoints() {
        const configs = [
            { id: 11, getRes: () => player.li.points }, 
            { id: 12, getRes: () => player.li.currentElectricity },
            { id: 13, getRes: () => player.be.prestiGems },
            { id: 14, getRes: () => player.p.waves },
        ];

        let oldTotal = layers.li.totalResearchPoints();
        let anyBought = false;

        for (const cfg of configs) {
            const b = layers.li.buyables[cfg.id];
            if (!b) continue;
            if (typeof b.unlocked === 'function' && !b.unlocked()) continue;
    
            let amt = getBuyableAmount("li", cfg.id);
            let limit = (typeof b.purchaseLimit === 'function')
                ? b.purchaseLimit()
                : (b.purchaseLimit ?? new Decimal(Infinity));
            if (!(limit instanceof Decimal)) limit = new Decimal(limit);
            let simRes = cfg.getRes();

            let count = 0;
            while (count < 200 && amt.add(count).lt(limit)) {
                let cost = b.cost(amt.add(count));
                if (simRes.lt(cost)) break;
                simRes = simRes.sub(cost);
                count++;
            }
    
            if (count > 0) {
                setBuyableAmount("li", cfg.id, amt.add(count));
                anyBought = true;
            }
        }
    
        if (anyBought) {
            let newTotal = layers.li.totalResearchPoints();
            if (newTotal.gt(oldTotal)) {
                player.li.researchPoint = player.li.researchPoint.add(newTotal.sub(oldTotal));
            }
        }
    },
    update(diff){
        if(player.li.resetTime - player.li.confirmTime > 5) player.li.confirmRespec = false
        if (hasUpgrade("li", 121)) {
            layers.li.freeBatchBuyResearchPoints();
        }
        if(layers.li.canGainElectricity()){
            player.li.currentElectricity = player.li.currentElectricity.add(layers.li.electricityGain().mul(diff)).min(layers.li.getElectricityCap())
            let consume = player.h.power.mul(player.li.hPowerConsumingPercentage).div(100);
            player.h.power = player.h.power.sub(consume).max(0);   
        }
        if(player.li.currentElectricity.gt(0)){
        let lossRate = 0.005;
        if (hasAchievement('a', 23)) lossRate = 0.001;
        player.li.currentElectricity = player.li.currentElectricity.sub(layers.li.getElectricityCap().mul(lossRate).mul(diff)).max(0)
        }
    },
    tabFormat:{
        "主页": {   
            content: [
                "main-display",
                "prestige-button",   
                ["display-text",
                    function(){return "你有 <span style='color:#FF66DD;text-shadow:0 0 10px'>"+format(player.h.points)+"</span> 氢"}],
                ["display-text",
                    function(){
                        let a = "你的锂加成氢获取 <span style='color:#FF66DD;text-shadow:0 0 10px'>"+format(layers.li.LiboostH())+"</span>x 加成氢能获取 <span style='color:#FF66DD;text-shadow:0 0 10px'>"+format(layers.li.LiboostHpower())+"</span>x 降低氦价格 / <span style='color:#FFBBDD;text-shadow:0 0 10px'>"+format(layers.li.LidivHecost())+"</span>"
                        if (hasMilestone("li",6)) a = a + "<br>加成温度点获取 <span style='color:#FFDD00;text-shadow:0 0 10px'>"+format(layers.li.LiboostTemPoint())+"</span>x"
                        if (hasUpgrade("li",13)) a = a + " 加成中微子获取 <span style='color:#FFFFFF;text-shadow:0 0 10px'>"+format(layers.li.LiboostPoints())+"</span>x"
                        if (hasUpgrade("li",14)) a = a + " 加成电子获取 <span style='color:#3F3FFF;text-shadow:0 0 10px'>"+format(layers.li.LiboostElectrons())+"</span>x"
                        if (hasUpgrade("b",43)) a = a + " <br>加成铍获取 <span style='color:#55CC77;text-shadow:0 0 10px'>"+format(layers.li.LiboostBe())+"</span>x"
                        if (hasUpgrade("li",22)) a = a + " 加成电能上限 <span style='color:#DDDD33;text-shadow:0 0 10px'>"+format(layers.li.LiboostCap())+"</span>x"
                        if (hasUpgrade("li",24)) a = a + " 加成光子获取 <span style='color:#FFFF7F;text-shadow:0 0 10px'>"+format(layers.li.LiboostPhotons())+"</span>x"
                        return a
                }],
                ["upgrades",[1,2]],
                "blank"
            ],
            unlocked(){return player.li.unlocked}
        },
        "锂程碑": {
            content: [
                "main-display",
                "prestige-button",
                "milestones"
            ],
            unlocked(){return player.li.unlocked}
        },
        "电池": {
            content: [
                "main-display",
                "prestige-button",
                
                ["display-text", function() {return "你有 <span style='color:#FF66DD;text-shadow:0 0 10px'>"+format(player.h.power)+"</span> 氢能，每秒生产 <span style='color:#DDDD33;text-shadow:0 0 10px'>"+format(layers.li.electricityGain())+"</span> 电能（至少需要 1e60 氢能）"}],
                ["display-text", function() {
                    return "由于存储技术不完善，电池每秒流失上限 " + (hasAchievement('a', 23) ? "0.1" : "0.5") + " % 的电能！";
                }],
                ["bar","battery1"],
                ["display-text", "以下滑条选择每秒将氢能转化为电能的 % 数！"],["slider", ["hPowerConsumingPercentage", 0, 10]],
                ["buyables",[3]],
            ],
            unlocked(){return player.be.unlocked}
        },
        "研究": {
            content: [
                "main-display",
                "prestige-button",
                ["buyables",[1]],["display-text", function(){return "你有 <span style='color:#DD0033;text-shadow:0 0 10px'>"+format(player.li.researchPoint)+"</span> 研究点"}],
                ["upgrades",[3,4,5,6,7,8,9,10,11,12,13,14,15]],
                "clickables"
            ],
            unlocked(){return hasUpgrade("li",21)}
        },
    },
    style: {
        background: "linear-gradient(135deg, #000000, #3F1F1F)",
        minHeight: "100vh"
    },
})
//
//
//
//
////////      //////
//      //  //      //
//      //  //////////
//      //  //
////////      ////////
addLayer("be", {
    name: "be",
    symbol: "Be",
    position: 1, 
    startData() { return {
        unlocked: false,
        points: zero,
        prestiGems: zero,
    }},
    branches: ["he"],
    color: "#55CC77",
    requires: new Decimal(400),
    resource: "铍",
    baseResource: "氦",
    baseAmount() {return player.he.points},
    type: "normal",
    exponent() {
        let exp = 25;
        if (player.n && totalAmmoniaTier() > 0) exp += totalAmmoniaTier();
        if (fluorineBerylliumCompleted()) exp += one;
        return exp;
    },
    marked(){ return fluorineBerylliumCompleted()
        ? { symbol: "F", color: "#7FFF3F" }
        : false; },
    gainMult() {
        let mult = one
        if (fluorineHeliumCompleted()) mult = mult.mul(10);
        if(hasUpgrade("b",43)) mult = mult.mul(layers.li.LiboostBe())
        if(hasMilestone("he",10)) mult = mult.mul(layers.he.temPointEffect6())
        if(hasUpgrade('be', 23)) mult = mult.mul(upgradeEffect('be', 23))
        if(hasUpgrade('b', 13)) mult = mult.mul(upgradeEffect('b', 13))
        if(hasAchievement('a', 24)) mult = mult.mul(achievementEffect('a', 24))
        if(hasMilestone("c",4)) mult = mult.mul(player.c.oil.add(1).pow(player.c.oil.add(1).log2().add(1)))
        if(hasUpgrade('o', 24)) mult = mult.mul(upgradeEffect('o', 24))
        if(hasUpgrade('be', 73)) mult = mult.mul(upgradeEffect('be', 73))
        if(hasUpgrade('li', 131)) mult = mult.mul(upgradeEffect('li', 131))
        if(hasUpgrade('f', 13)) mult = mult.mul(upgradeEffect('f', 13))
        if(totalAmmoniaTier() >= 11) mult = mult.mul(n(totalAmmoniaTier() + 1).pow(3).add(1))
        return mult
    },
    gainExp() {
        let exp = one
        if(player.b.inBorane) exp = exp.mul(0.66686)
        if(player.c.inExtract) exp = exp.mul(0.666)
        return exp
    },
    row: 1,
    layerShown(){return player.be.unlocked||hasMilestone("he",7)},
    passiveGeneration(){
        let a = zero
        if(hasUpgrade("be",11)) a = one
        return a
    },
    resetsNothing() {return hasAchievement("a",15)},
    hotkeys: [
        {key: "b", description: "B: 进行一次铍重置", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    // ========== 新增升级 ==========
    upgrades: {
        11: {
            title: "铍自动化",
            description: "自动获取重置时的 100% 铍 /s。",
            cost: new Decimal(20),
            currencyDisplayName: "转生宝石",
            currencyInternalName: "prestiGems",
            currencyLayer: "be",
            unlocked() { return (player.be.prestiGems && player.be.prestiGems.gte(10))||hasUpgrade("be",[this.id]); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3FFFFF'};
                } else {
                    return {};
                }
            }
        },
        12: {
            title: "卓越电子",
            description: "自动获取转化时的 100% 电子 /s。",
            cost: new Decimal(30),
            currencyDisplayName: "转生宝石",
            currencyInternalName: "prestiGems",
            currencyLayer: "be",
            unlocked() { return hasUpgrade("be",11)||hasUpgrade("be",[this.id]); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3FFFFF'};
                } else {
                    return {};
                }
            }
        },
        13: {
            title: "绿石科技",
            description: "解锁石研究点，且研究点加成中微子与氢获取。",
            cost: new Decimal(40),
            currencyDisplayName: "转生宝石",
            currencyInternalName: "prestiGems",
            currencyLayer: "be",
            effect() {
                if(hasMilestone("c",7)) {
                    return one
                } else if (hasUpgrade("li", 71)) {
                    return layers.li.totalResearchPoints().add(1);
                } else {
                    return player.li.researchPoint.add(1);
                }
            },
            effectDisplay() { return "x" + format(this.effect()); },
            unlocked() { return hasUpgrade("be", 12) || hasUpgrade("be", [this.id]); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
            return {'background-color': '#3FFFFF'};
                } else {
                    return {};
                }
            }
        },
        14: {
            title: "平行回归",
            description: "解锁新的锂研究。",
            cost: new Decimal(60),
            currencyDisplayName: "转生宝石",
            currencyInternalName: "prestiGems",
            currencyLayer: "be",
            unlocked() { return hasUpgrade("be",13)||hasUpgrade("be",[this.id]); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3FFFFF'};
                } else {
                    return {};
                }
            }
        },
        21: {
            title: "中子源的命运",
            description: "铍加成中微子。",
            effect() {
                let eff = player.be.points.add(1).pow(0.4).add(1);
                return eff;
            },
            effectDisplay() { return "x" + format(this.effect()); },
            cost: new Decimal(70),
            currencyDisplayName: "转生宝石",
            currencyInternalName: "prestiGems",
            currencyLayer: "be",
            unlocked() { return hasUpgrade("p",75)||hasUpgrade("be",[this.id]); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3FFFFF'};
                } else {
                    return {};
                }
            }
        },
        22: {
            title: "强子化",
            description: "铍加成氢。",
            effect() {
                let eff = player.be.points.add(1).pow(0.3).add(1);
                return eff;
            },
            effectDisplay() { return "x" + format(this.effect()); },
            cost: new Decimal(80),
            currencyDisplayName: "转生宝石",
            currencyInternalName: "prestiGems",
            currencyLayer: "be",
            unlocked() { return hasUpgrade("be",21)||hasUpgrade("be",[this.id]); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3FFFFF'};
                } else {
                    return {};
                }
            }
        },
        23: {
            title: "大型铍墙",
            description: "铍加成自身。",
            effect() {
                let eff = player.be.points.add(1).pow(0.2).add(1);
                return eff;
            },
            effectDisplay() { return "x" + format(this.effect()); },
            cost: new Decimal(90),
            currencyDisplayName: "转生宝石",
            currencyInternalName: "prestiGems",
            currencyLayer: "be",
            unlocked() { return hasUpgrade("be",22)||hasUpgrade("be",[this.id]); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3FFFFF'};
                } else {
                    return {};
                }
            }
        },
        24: {
            title: "金属同质化",
            description: "铍加成电能上限。",
            effect() {
                let eff = player.be.points.add(1).pow(0.1).add(1);
                return eff;
            },
            effectDisplay() { return "x" + format(this.effect()); },
            cost: new Decimal(100),
            currencyDisplayName: "转生宝石",
            currencyInternalName: "prestiGems",
            currencyLayer: "be",
            unlocked() { return hasUpgrade("be",23)||hasUpgrade("be",[this.id]); },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3FFFFF'};
                } else {
                    return {};
                }
            }
        },
    },
    milestones:{
        1:{
            requirementDescription: "1 铍",
            effectDescription: "解锁新的锂层内容，且氦与锂的价格 / 2。",
            done(){return player.be.points.gte(1)},
            unlocked(){return true},
        },
        2:{
            requirementDescription: "100 铍",
            effectDescription: "自动且最大重置锂。",
            done(){return player.be.points.gte(100)},
            unlocked(){return true},
        },
        3:{
            requirementDescription: "1000 铍",
            effectDescription: "解锁新的锂研究，和氢与温度点的升级。",
            done(){return player.be.points.gte(1000)},
            unlocked(){return hasMilestone("be",1)},
        }
    },
    update(diff){
        if (hasUpgrade("be", 12)) {
            let gain = player.points.add(1).log2().add(1).log2().add(1).floor();

            if (hasUpgrade('li',14)) gain = gain.mul(layers.li.LiboostElectrons()).floor();
            if (hasUpgrade('p',71)) gain = gain.mul(upgradeEffect("p",71)).floor();
            if (hasUpgrade('li',81)) gain = gain.mul(upgradeEffect("li",81)).floor();
            if (hasUpgrade('b',51)) gain = gain.mul(upgradeEffect("b",51)).floor();
            if (hasUpgrade('c', 23)) gain = gain.mul(upgradeEffect("c",23)).floor();
            if (hasAchievement('a',35)) gain = gain.mul(achievementEffect("a",35)).floor();
            if (hasMilestone('c', 1)) gain = gain.mul(player.c.entropy.add(1).pow(player.c.oil).add(1).log2().add(1)).floor();
            if (hasUpgrade('p',87)) gain = gain.mul(upgradeEffect("p",87)).floor();
            if (hasMilestone('he',14)) gain = gain.mul(layers.he.temPointEffect10()).floor();
            if (hasAchievement('a',51)) gain = gain.mul(player.f.balloon.add(1)).floor();
            if (fluorineHeliumCompleted) gain = gain.mul(10);
            if(player.b.inBorane) gain = gain.pow(0.66686).floor();
            if(player.c.inExtract) gain = gain.pow(0.666).floor();
            
            if (gain.gt(0)) {
                player.p.electrons = player.p.electrons.add(gain.mul(diff));
            }
        }
    },
    clickables: {
        21: {
            title: "转生",
            display() {
                if (berylliumDisabled()) return "转生已被禁用。";
                let gain = player.be.points.add(1).ln().add(1).floor();
                if(hasUpgrade("p",83)) gain = gain.mul(player.be.points.add(1).log10().add(1).floor());
                if(fluorineBerylliumCompleted()) gain = gain.mul(player.be.points.add(1).log2().add(1).floor());
                if(player.b.inBorane) gain = gain.pow(0.66686);
                if(player.c.inExtract) gain = gain.pow(0.666);
                return "重置中微子、电子、氢、氢能、所有类型的气球、氦、温度点、锂、电能、铍。<br>获得 <span style='color:#117777;text-shadow:0 0 10px'>" + format(gain) + "</span> 转生宝石。（至少需要 1e10 铍）";
            },
            unlocked() { return hasUpgrade("p",65); },
            canClick() { 
                if (berylliumDisabled()) return false;
                return player.be.points.gt(1e10); 
            },
            onClick: function() {
                if (berylliumDisabled()) return;
                let gain = player.be.points.add(1).ln().add(1).floor();
                if (hasUpgrade("p",83)) gain = gain.mul(player.be.points.add(1).log10().add(1).floor());
                if(fluorineBerylliumCompleted()) gain = gain.mul(player.be.points.add(1).log2().add(1).floor());
                if (player.b.inBorane) gain = gain.pow(0.66686);
                if (player.c.inExtract) gain = gain.pow(0.666);
            
                player.points = new Decimal(0);
                player.p.electrons = new Decimal(0);
                player.h.points = new Decimal(0);
                player.h.power = new Decimal(0);
                player.h.balloon = new Decimal(0);
                player.he.points = new Decimal(0);
                player.he.balloon = new Decimal(0);
                player.he.temPoint = new Decimal(0);
                player.li.points = new Decimal(0);
                player.li.currentElectricity = new Decimal(0);
                player.be.points = new Decimal(0);

                player.be.prestiGems = player.be.prestiGems.add(gain);
                player.p.points = player.points;
                // ==== 新增：确保所有 balloon 属性存在 ====
                ['h', 'he', 'n'].forEach(layer => {
                    if (!player[layer]) player[layer] = getStartLayerData(layer);
                    if (!(player[layer].balloon instanceof Decimal)) {
                        player[layer].balloon = new Decimal(0);
                    }
                });
                needCanvasUpdate = true;
                fixSave();
                updateTemp();
                updateTemp();
            },
            style() {
                return {
                    'background-color': this.canClick() ? "#3FFFFF" : "#BF8F8F",
                };
            }
        }
    },
    prestiGemsGet() {
        if (berylliumDisabled()) return zero;
        let gain = player.be.points.add(1).ln().add(1).floor();
        if(hasUpgrade("p",83)) gain = gain.mul(player.be.points.add(1).log10().add(1).floor());
        if(fluorineBerylliumCompleted()) gain = gain.mul(player.be.points.add(1).log2().add(1).floor());
        if(player.b.inBorane) gain = gain.pow(0.66686);
        if(player.c.inExtract) gain = gain.pow(0.666);
        return gain;
    },
    tabFormat:{
        "主页": {   
            content: [
                "main-display","prestige-button",   
                ["display-text",
                    function(){return "你有 <span style='color:#FFBBDD;text-shadow:0 0 10px'>"+format(player.he.points)+"</span> 氦"}],
                "milestones"
            ],
            unlocked(){return player.be.unlocked}
        },
        "转生宝石": {
            content: [
                "main-display",
                "prestige-button",
                ["display-text", function(){ 
                    return "你有 <span style='color:#3FFFFF;text-shadow:0 0 10px'>" + format(player.be.prestiGems) + "</span> 转生宝石";
                }],
                "clickables",
                "upgrades"
            ],
            unlocked(){ return hasUpgrade("p",65); },
            buttonStyle: {'border-color': '#3FFFFF'},
            style: {
                background: "",
            }
        }
    },
    style: {
        background: "linear-gradient(135deg, #000000, #1F3F1F)",
        minHeight: "100vh"
    },
},)
/*
|||||\\\\\
|||||    \\
|||||     \\
|||||      ||
|||||     //
|||||    //
|||||====
|||||    \\
|||||     \\
|||||      ||
|||||     //
|||||    //
|||||/////

L:good
Note: Periodic Elements Incremental Tree is a completely free incremental game based on The-Modding-Tree Engine. Visit banana3864.github.io/PEIT for the latest & official game. If you are not playing on this website, please go to the official website above. Author: Liuliu66686(main) & Banana3864
*/
addLayer("b", {
    name: "b",
    symbol: "B",
    position: 1, 
    startData() { return {
        unlocked: false,
        points: zero,
        inBorane: false,
        borane1: zero,
        borane2: zero,
        borane3: zero,
        borane4: zero,
        borane5: zero,
        borane6: zero,
        gainBorane: [],
        boraneGainFloorN: zero,
        transcendCrystals: zero,
    }},
    branches: ["he"],
    color: "#992222",
    requires: new Decimal(1e140),
    resource: "硼",
    baseResource: "温度点",
    baseAmount() {return player.he.temPoint},
    type: "static", 
    exponent() {
        let exp = three;
        if (hasAchievement('a', 32)) {
            exp -= achievementEffect('a',32);
        }
        return exp
    },
    marked(){ return fluorineBoronCompleted()
        ? { symbol: "F", color: "#7FFF3F" }
        : false; },
    gainMult() {
        let mult = one
        if(hasUpgrade("b",11)) mult = mult.div(upgradeEffect("b",11))
        if(hasUpgrade("b",14)) mult = mult.div(upgradeEffect("b",14))
        if(hasUpgrade("b",42)) mult = mult.div(upgradeEffect("b",42))
        if(hasUpgrade("li",91)) mult = mult.div(upgradeEffect("li",91))
        if(hasUpgrade("li",152)) mult = mult.div(upgradeEffect("li",152))
        if(hasAchievement('a',31)) mult = mult.div(achievementEffect('a',31))
        if(hasMilestone("c",5)) mult = mult.div(player.c.points.pow(player.c.points.add(1).log2().add(1).log2().add(1)))
        if(hasUpgrade("p",96)) mult = mult.div(upgradeEffect("p",96))
        if(hasUpgrade("o",31)) mult = mult.div(upgradeEffect("o",31))
        if(hasUpgrade("o",33)) mult = mult.div(upgradeEffect("o",33))
        if(hasUpgrade("f",14)) mult = mult.div(upgradeEffect("f",14))
        if(hasMilestone("ne",1)) mult = mult.div(player.ne.balloon.add(1).pow(player.ne.balloon.add(1).log2().add(1)).add(1).pow(player.ne.balloon.add(1).pow(player.ne.balloon.add(1).log2().add(1)).add(1)).add(1))
        if(hasMilestone("ne",5)) mult = mult.div(getBuyableAmount("ne", 22).add(1).pow(getBuyableAmount("ne", 22).mul(player.ne.points)))
        return mult
    },
    gainExp() {
        let exp = one
        return exp
    },
    row: 2,
    layerShown() { return player.b.unlocked||hasAchievement("a",25); },
    resetsNothing() { return hasMilestone("b",3); },
    canBuyMax() { return hasMilestone("b", 8); }, 
    autoPrestige() { return hasMilestone("b", 9); },
    hotkeys: [
        {key: "shift+b", description: "Shift+B: 进行一次硼重置", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    // ========== 新增 doReset（保留里程碑） ==========
    doReset: function() {
        // ===== 添加解锁逻辑 =====
        if (!player[this.layer].unlocked) {
            player[this.layer].unlocked = true;
            needCanvasUpdate = true;
            player[this.layer].justUnlocked = true;
            setTimeout(() => {
                if (player[this.layer]) player[this.layer].justUnlocked = false;
            }, 2000);
            // 若有 unlockOrder 需要处理，可按需添加
        }
        // ===== 原有代码继续 =====
        if (!player[this.layer] || !tmp[this.layer]) return;
        if (!canReset(this.layer)) return;

        let skipReset = run(this.resetsNothing, this);

        // ---------- 安全备份（仅当需要重置时） ----------
        let backup = null;
        if (!skipReset) {
            backup = {};
            for (let layer in player) {
                if (player[layer] && typeof player[layer] === 'object') {
                    backup[layer] = {
                        milestones: Array.isArray(player[layer].milestones) ? player[layer].milestones.slice() : [],
                        achievements: Array.isArray(player[layer].achievements) ? player[layer].achievements.slice() : []
                    };
                }
            }
        }
    
        let gain = tmp[this.layer].resetGain || new Decimal(0);
        if (this.onPrestige) run(this.onPrestige, this, gain);
        addPoints(this.layer, gain);
        tmp[this.layer].baseAmount = decimalZero;

        if (skipReset) {
            updateTemp();
            updateTemp();
            return;
        }

        // ---------- 以下为正常重置逻辑（仅当 skipReset 为 false 时执行） ----------
        let row = this.row;
        for (let layerResetting in layers) {
            if (row >= layers[layerResetting].row) {
                completeChallenge(layerResetting);
            }
        }

        player.points = getStartPoints();

        let keep = ['milestones', 'achievements'];
        for (let x = 0; x <= maxRow; x++) {
            for (let lr in ROW_LAYERS[x]) {
                if (lr !== this.layer) layerDataReset(lr, keep);
            }
        }
        for (let r in OTHER_LAYERS) {
            for (let lr in OTHER_LAYERS[r]) {
                if (lr !== this.layer) {
                    if (lr === "p") {
                        let savedGluon = player.p.buyables && player.p.buyables[21] ? player.p.buyables[21] : zero;
                        let savedForce = player.p.gluonForce || zero;
                        let savedPUpgrades = player.p.upgrades ? player.p.upgrades.filter(id => Number(id) >= 100) : [];
                        
                        layerDataReset(lr, keep);
                        
                        player.p.buyables[21] = savedGluon;
                        player.p.gluonForce = savedForce;
                        player.p.upgrades = savedPUpgrades;
                    } else {
                        layerDataReset(lr, keep);
                    }
                }
            }
        }

        player[this.layer].resetTime = 0;

        if (backup) {
            for (let layer in backup) {
                if (player[layer]) {
                    if (backup[layer].milestones) {
                        player[layer].milestones = backup[layer].milestones;
                    }
                    if (backup[layer].achievements) {
                        player[layer].achievements = backup[layer].achievements;
                    }
                }
            }
        }

        updateTemp();
        updateTemp();
    },
    milestones:{
        1:{
            requirementDescription: "1 硼",
            effectDescription: "第三行重置不重置里程碑，并自动获取转生时的 100% 转生宝石 /s。",
            done(){return player.b.points.gte(1)},
            unlocked(){return player.b.unlocked},
        },
        2:{
            requirementDescription: "2 硼",
            effectDescription: "自动点击提升冷却氦，并解锁新的温度点升级。",
            done(){return player.b.points.gte(2)},
            unlocked(){return hasMilestone("b",1)},
        },
        3:{
            requirementDescription: "3 硼",
            effectDescription: "解锁硼烷，并让第三行不再重置任何东西。",
            done(){return player.b.points.gte(3)},
            unlocked(){return hasMilestone("b",2)},
        },
        4:{
            requirementDescription: "4 硼",
            effectDescription: "自动购买 粒子加速器|相织，并解锁一种新的硼烷。",
            done(){return player.b.points.gte(4)},
            unlocked(){return hasMilestone("b",3)},
        },
        5:{
            requirementDescription: "5 硼",
            effectDescription: "解锁一种新的硼烷。",
            done(){return player.b.points.gte(5)},
            unlocked(){return hasMilestone("b",4)},
        },
        6:{
            requirementDescription: "6 硼",
            effectDescription: "解锁一种新的硼烷。",
            done(){return player.b.points.gte(6)},
            unlocked(){return hasMilestone("b",5)},
        },
        7:{
            requirementDescription: "7 硼",
            effectDescription: "解锁一种新的硼烷。",
            done(){return player.b.points.gte(7)},
            unlocked(){return hasMilestone("b",6)},
        },
        8:{
            requirementDescription: "11 硼",
            effectDescription: "最大获取硼。",
            done(){return player.b.points.gte(11)},
            unlocked(){return hasMilestone("b",7)},
        },
        9:{
            requirementDescription: "18 硼",
            effectDescription: "自动获取硼。",
            done(){return player.b.points.gte(18)},
            unlocked(){return hasMilestone("b",8)},
        },
    },
    upgrades:{
        11:{
            title:"癸硼烷助力硼",
            description:"癸硼烷降低硼价格。",
            effect(){
                let effect = player.b.borane1
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            cost: new Decimal(3000),
            unlocked(){return player.b.unlocked},
            currencyDisplayName:"癸硼烷",
            currencyInternalName:"borane1",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF3F3F'};
                } else {
                    return {};
                }
            }
        },
        12:{
            title:"癸硼烷助力锂",
            description:"癸硼烷降低锂价格。",
            effect(){
                let effect = player.b.borane1.add(1).pow(1.1).add(1)
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            cost: new Decimal(27000),
            unlocked(){return hasUpgrade("b",21)},
            currencyDisplayName:"癸硼烷",
            currencyInternalName:"borane1",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF3F3F'};
                } else {
                    return {};
                }
            }
        },
        13:{
            title:"癸硼烷助力铍",
            description:"癸硼烷加成铍。",
            effect(){
                let effect = player.b.borane1.add(1).pow(0.9).add(1)
                return effect
            },
            effectDisplay(){return format(this.effect())+"x"},
            cost: new Decimal(270000),
            unlocked(){return hasUpgrade("b",22)},
            currencyDisplayName:"癸硼烷",
            currencyInternalName:"borane1",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF3F3F'};
                } else {
                    return {};
                }
            }
        },
        14:{
            title:"癸硼烷推进硼",
            description:"铍降低硼价格。",
            effect(){
                let effect = player.be.points.add(1).pow(0.7).add(1)
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            cost: new Decimal(1700000),
            unlocked(){return hasUpgrade("b",23)},
            currencyDisplayName:"癸硼烷",
            currencyInternalName:"borane1",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF3F3F'};
                } else {
                    return {};
                }
            }
        },
        15:{
            title:"癸硼烷终极升级",
            description:"解锁新层级。",
            cost: new Decimal(3000000),
            unlocked(){return hasUpgrade("b",24)},
            currencyDisplayName:"癸硼烷",
            currencyInternalName:"borane1",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF3F3F'};
                } else {
                    return {};
                }
            }
        },
        21:{
            title:"己硼烷助力冷却",
            description:"己硼烷加成温度点。",
            effect(){
                let effect = player.b.borane2
                return effect
            },
            effectDisplay(){return format(this.effect())+"x"},
            cost: new Decimal(300),
            unlocked(){return hasMilestone("b",4)},
            currencyDisplayName:"己硼烷",
            currencyInternalName:"borane2",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF7F3F'};
                } else {
                    return {};
                }
            }
        },
        22:{
            title:"己硼烷提升冷却",
            description:"己硼烷加成提升冷却氦时间。",
            effect(){
                let effect = player.b.borane2.add(1).log2().add(1)
                return effect
            },
            effectDisplay(){return format(this.effect())+"x"},
            cost: new Decimal(600),
            unlocked(){return hasUpgrade("b",31)},
            currencyDisplayName:"己硼烷",
            currencyInternalName:"borane2",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF7F3F'};
                } else {
                    return {};
                }
            }
        },
        23:{
            title:"己硼烷瓦解软上限",
            description:"移除 温度点效果|句芒 的软上限。",
            cost: new Decimal(1000),
            unlocked(){return hasUpgrade("b",32)},
            currencyDisplayName:"己硼烷",
            currencyInternalName:"borane2",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF7F3F'};
                } else {
                    return {};
                }
            }
        },
        24:{
            title:"己硼烷助力氦",
            description:"己硼烷降低氦价格，并可以同时生产至多 2 种硼烷。",
            effect(){
                let effect = player.b.borane2.add(1).pow(0.9).add(1)
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            cost: new Decimal(2100),
            unlocked(){return hasUpgrade("b",33)},
            currencyDisplayName:"己硼烷",
            currencyInternalName:"borane2",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF7F3F'};
                } else {
                    return {};
                }
            }
        },
        25:{
            title:"己硼烷终极升级",
            description:"制取时重置硼，但结束制取时，硼加成硼烷产能。",
            effect(){
                let effect = player.b.points.add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(5000),
            unlocked(){return hasUpgrade("b",61)},
            currencyDisplayName:"己硼烷",
            currencyInternalName:"borane2",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF7F3F'};
                } else {
                    return {};
                }
            }
        },
        31:{
            title:"戊硼烷助力电能",
            description:"戊硼烷加成电能上限。",
            effect(){
                let effect = player.b.borane3.add(1).log2().add(1)
                return effect
            },
            effectDisplay(){return format(this.effect())+"x"},
            cost: new Decimal(300),
            unlocked(){return hasMilestone("b",5)},
            currencyDisplayName:"戊硼烷",
            currencyInternalName:"borane3",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFFF3F'};
                } else {
                    return {};
                }
            }
        },
        32:{
            title:"戊硼烷助力中微子",
            description:"戊硼烷加成中微子。",
            effect(){
                let effect = player.b.borane3
                return effect
            },
            effectDisplay(){return format(this.effect())+"x"},
            cost: new Decimal(600),
            unlocked(){return hasUpgrade("b",41)},
            currencyDisplayName:"戊硼烷",
            currencyInternalName:"borane3",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFFF3F'};
                } else {
                    return {};
                }
            }
        },
        33:{
            title:"戊硼烷助力氢能",
            description:"戊硼烷加成氢能。",
            effect(){
                let effect = player.b.borane3.add(1).pow(0.9).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(1000),
            unlocked(){return hasUpgrade("b",42)},
            currencyDisplayName:"戊硼烷",
            currencyInternalName:"borane3",
            currencyLayer:"b",   
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFFF3F'};
                } else {
                    return {};
                }
            }
        },
        34:{
            title:"戊硼烷助力熵",
            description:"戊硼烷加成熵。",
            effect(){
                let effect = player.b.borane3.add(1).ln().add(1).floor()
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(2100),
            unlocked(){return hasUpgrade("b",62)},
            currencyDisplayName:"戊硼烷",
            currencyInternalName:"borane3",
            currencyLayer:"b",   
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFFF3F'};
                } else {
                    return {};
                }
            }
        },
        35:{
            title:"戊硼烷终极升级",
            description:"铍加成硼烷产能。",
            effect(){
                let effect = player.be.points.add(1).ln().add(1);
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(5000),
            unlocked(){return hasUpgrade("b",34)},
            currencyDisplayName:"戊硼烷",
            currencyInternalName:"borane3",
            currencyLayer:"b",   
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FFFF3F'};
                } else {
                    return {};
                }
            }
        },
        41:{
            title:"丁硼烷助力转生",
            description:"转生宝石加成中微子、氢、温度点。",
            effect(){
                let effect = player.be.prestiGems.add(1)
                return effect
            },
            effectDisplay(){return format(this.effect()) + "x"},
            cost: new Decimal(300),
            unlocked(){return hasMilestone("b",6)},
            currencyDisplayName:"丁硼烷",
            currencyInternalName:"borane4",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3FFF3F'};
                } else {
                    return {};
                }
            }
        },
        42:{
            title:"丁硼烷助力宝石",
            description:"转生宝石降低氦、锂、硼的价格。",
            effect(){
                let effect = player.be.prestiGems.add(1).pow(1.1).add(1)
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            cost: new Decimal(600),
            unlocked(){return hasUpgrade("b",51)},
            currencyDisplayName:"丁硼烷",
            currencyInternalName:"borane4",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3FFF3F'};
                } else {
                    return {};
                }
            }
        },
        43:{
            title:"丁硼烷解放锂",
            description:"解锁锂的第七个效果。",
            cost: new Decimal(1000),
            unlocked(){return hasUpgrade("b",63)},
            currencyDisplayName:"丁硼烷",
            currencyInternalName:"borane4",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3FFF3F'};
                } else {
                    return {};
                }
            }
        },
        44:{
            title:"丁硼烷助力碳",
            description:"丁硼烷加成碳。",
            cost: new Decimal(2100),
            effect(){
                let effect = player.b.borane4.add(1).pow(1.1).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return hasUpgrade("b",43)},
            currencyDisplayName:"丁硼烷",
            currencyInternalName:"borane4",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3FFF3F'};
                } else {
                    return {};
                }
            }
        },
        45:{
            title:"丁硼烷终极升级",
            description:"碳加成硼烷产能。",
            cost: new Decimal(5000),
            effect(){
                let effect = player.c.points.add(1).log2().add(1).log2().add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return hasUpgrade("b",43)},
            currencyDisplayName:"丁硼烷",
            currencyInternalName:"borane4",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3FFF3F'};
                } else {
                    return {};
                }
            }
        },
        51:{
            title:"乙硼烷助力电子",
            description:" 乙硼烷加成电子获取。",
            effect(){
                let effect = player.b.borane5.add(1).log2().add(1).floor()
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(300),
            unlocked(){return hasMilestone("b",7)},
            currencyDisplayName:"乙硼烷",
            currencyInternalName:"borane5",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        52:{
            title:"乙硼烷还原 I",
            description:"优化己硼烷的公式。",
            cost: new Decimal(600),
            unlocked(){return hasUpgrade("b",64)},
            currencyDisplayName:"乙硼烷",
            currencyInternalName:"borane5",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        53:{
            title:"乙硼烷还原 II",
            description:"优化戊硼烷的公式。",
            cost: new Decimal(1000),
            unlocked(){return hasUpgrade("b",52)},
            currencyDisplayName:"乙硼烷",
            currencyInternalName:"borane5",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        54:{
            title:"乙硼烷还原 III",
            description:"优化丁硼烷的公式。",
            cost: new Decimal(2100),
            unlocked(){return hasUpgrade("b",53)},
            currencyDisplayName:"乙硼烷",
            currencyInternalName:"borane5",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        55:{
            title:"乙硼烷终极还原",
            description:"优化乙硼烷的公式，并解锁光子。",
            cost: new Decimal(5000),
            unlocked(){return hasUpgrade("b",54)},
            currencyDisplayName:"乙硼烷",
            currencyInternalName:"borane5",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#3F3FFF'};
                } else {
                    return {};
                }
            }
        },
        61:{
            title:"硼-10",
            description:"解锁完整己硼烷升级。",
            effect(){
                let effect = one
                return effect
            },
            effectDisplay(){return "+"+format(this.effect())},
            cost: new Decimal(15),
            unlocked(){return player.b.transcendCrystals.gte(10)||hasUpgrade("b",[this.id])},
            currencyDisplayName:"超越水晶",
            currencyInternalName:"transcendCrystals",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7F3FFF'};
                } else {
                    return {};
                }
            }
        },
        62:{
            title:"硼-11",
            description:"解锁完整戊硼烷升级。",
            effect(){
                let effect = two
                return effect
            },
            effectDisplay(){return "+"+format(this.effect())},
            cost: new Decimal(50),
            unlocked(){return hasUpgrade("b",61)&&hasUpgrade("b",25)},
            currencyDisplayName:"超越水晶",
            currencyInternalName:"transcendCrystals",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7F3FFF'};
                } else {
                    return {};
                }
            }
        },
        63:{
            title:"丙硼烷",
            description:"解锁完整丁硼烷升级。",
            effect(){
                let effect = three
                return effect
            },
            effectDisplay(){return "+"+format(this.effect())},
            cost: new Decimal(100),
            unlocked(){return hasUpgrade("b",62)&&hasUpgrade("b",35)},
            currencyDisplayName:"超越水晶",
            currencyInternalName:"transcendCrystals",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7F3FFF'};
                } else {
                    return {};
                }
            }
        },
        64:{
            title:"甲硼烷",
            description:"解锁完整乙硼烷升级。",
            effect(){
                let effect = four
                return effect
            },
            effectDisplay(){return "+"+format(this.effect())},
            cost: new Decimal(185),
            unlocked(){return hasUpgrade("b",63)&&hasUpgrade("b",45)},
            currencyDisplayName:"超越水晶",
            currencyInternalName:"transcendCrystals",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7F3FFF'};
                } else {
                    return {};
                }
            }
        },
        71:{
            title:"氨硼烷助力光子",
            description:" 氨硼烷加成光子获取。",
            effect(){
                let effect = player.b.borane6.add(1).log2().add(1).floor()
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(3000000),
            unlocked(){return totalAmmoniaTier() >= 3},
            currencyDisplayName:"氨硼烷",
            currencyInternalName:"borane6",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF3FBF'};
                } else {
                    return {};
                }
            }
        },
        72:{
            title:"氨硼烷助力碳",
            description:" 氨硼烷加成碳。",
            effect(){
                let effect = player.b.borane6.add(1).pow(0.6).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(4000000),
            unlocked(){return hasUpgrade("b",71)},
            currencyDisplayName:"氨硼烷",
            currencyInternalName:"borane6",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF3FBF'};
                } else {
                    return {};
                }
            }
        },
        73:{
            title:"氨硼烷助力铍",
            description:" 氨硼烷加成铍。",
            effect(){
                let effect = player.b.borane6.add(1).pow(0.7).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(5000000),
            unlocked(){return hasUpgrade("b",72)},
            currencyDisplayName:"氨硼烷",
            currencyInternalName:"borane6",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF3FBF'};
                } else {
                    return {};
                }
            }
        },
        74:{
            title:"氨硼烷助力氢",
            description:" 氨硼烷加成氢。",
            effect(){
                let effect = player.b.borane6.add(1).pow(0.8).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(6000000),
            unlocked(){return hasUpgrade("b",73)},
            currencyDisplayName:"氨硼烷",
            currencyInternalName:"borane6",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF3FBF'};
                } else {
                    return {};
                }
            }
        },
        75:{
            title:"氨硼烷终极升级",
            description:" 氨硼烷加成中微子。",
            effect(){
                let effect = player.b.borane6.add(1).pow(0.9).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(7000000),
            unlocked(){return hasUpgrade("b",74)},
            currencyDisplayName:"氨硼烷",
            currencyInternalName:"borane6",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#FF3FBF'};
                } else {
                    return {};
                }
            }
        },
        81:{
            title:"碳硼烷酸",
            description:"氦，锂，硼，自动点击者，氧和氟降低氖价格。",
            effect(){
                let effect = player.he.points.add(1).mul(player.li.points).add(1).mul(player.b.points).add(1).mul(getBuyableAmount("c",11)).add(1).mul(player.o.points).add(1).mul(player.f.points).add(1)
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            cost: new Decimal(1000000),
            unlocked(){return hasMilestone("c",15)},
            currencyDisplayName:"超越水晶",
            currencyInternalName:"transcendCrystals",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7F3FFF'};
                } else {
                    return {};
                }
            }
        },
        82:{
            title:"硼酸",
            description:"氖气球降低氖价格。",
            effect(){
                let effect = player.ne.balloon.add(1)
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            cost: new Decimal(2000000),
            unlocked(){return hasUpgrade("li",152)},
            currencyDisplayName:"超越水晶",
            currencyInternalName:"transcendCrystals",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7F3FFF'};
                } else {
                    return {};
                }
            }
        },
        83:{
            title:"偏硼酸",
            description:"氮气球降低氖价格。",
            effect(){
                let effect = player.n.balloon.add(1)
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            cost: new Decimal(3000000),
            unlocked(){return hasUpgrade("li",152)},
            currencyDisplayName:"超越水晶",
            currencyInternalName:"transcendCrystals",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7F3FFF'};
                } else {
                    return {};
                }
            }
        },
        84:{
            title:"四硼酸",
            description:"气球降低氖价格。",
            effect(){
                let effect = player.h.balloon.add(1)
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            cost: new Decimal(4000000),
            unlocked(){return hasUpgrade("li",152)},
            currencyDisplayName:"超越水晶",
            currencyInternalName:"transcendCrystals",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7F3FFF'};
                } else {
                    return {};
                }
            }
        },
        91:{
            title:"过硼酸",
            description:"超越水晶降低氖价格。",
            effect(){
                let effect = player.b.transcendCrystals.add(1).pow(3).add(1)
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            cost: new Decimal(5000000),
            unlocked(){return hasUpgrade("li",152)},
            currencyDisplayName:"超越水晶",
            currencyInternalName:"transcendCrystals",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7F3FFF'};
                } else {
                    return {};
                }
            }
        },
        92:{
            title:"氟硼酸",
            description:"氨硼烷降低氖价格。",
            effect(){
                let effect = player.b.borane6
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            cost: new Decimal(6000000),
            unlocked(){return hasUpgrade("li",152)},
            currencyDisplayName:"超越水晶",
            currencyInternalName:"transcendCrystals",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7F3FFF'};
                } else {
                    return {};
                }
            }
        },
        93:{
            title:"氮化硼",
            description:"乙硼烷降低氖价格。",
            effect(){
                let effect = player.b.borane5
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            cost: new Decimal(8000000),
            unlocked(){return hasUpgrade("li",152)},
            currencyDisplayName:"超越水晶",
            currencyInternalName:"transcendCrystals",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7F3FFF'};
                } else {
                    return {};
                }
            }
        },
        94:{
            title:"碳化硼",
            description:"光子降低氖价格。",
            effect(){
                let effect = player.p.photons.add(2)
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            cost: new Decimal(11000000),
            unlocked(){return hasUpgrade("li",152)},
            currencyDisplayName:"超越水晶",
            currencyInternalName:"transcendCrystals",
            currencyLayer:"b",
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {};
                } else if (canAffordUpgrade(this.layer, this.id)) {
                    return {'background-color': '#7F3FFF'};
                } else {
                    return {};
                }
            }
        },
    },
    clickables:{
        11:{
            title() {return "制取"},
            display() {
                if (boronDisabled()) return "硼烷产能已被禁用。";
                let text = "当前状态：" + (player.b.inBorane?"进行中":"闲置") + "<br>重置转生的所有内容与转生宝石。<br>制取削弱：中微子、电子、氢、氢能、温度点、电能上限、铍、转生宝石^0.66686。<br>结束制取时，气球和温度点加成硼烷产能。<br>当前硼烷产能：<span style='color:#441111;text-shadow:0 0 10px'>"+format(player.b.boraneGainFloorN)+"</span> <br>当前效果：获得 <span style='color:#441111;text-shadow:0 0 10px'>"+format(layers.b.boraneGainFloor())+"</span> 硼烷产能<br>增加 <span style='color:#441111;text-shadow:0 0 10px'>"+format(layers.b.boraneGainFloor().sub(player.b.boraneGainFloorN).max(0))+"</span> 硼烷产能"
                return text
            },
            canClick() {
                if (boronDisabled()) return false;
                return true
            },
            onClick() {
                if (boronDisabled()) return;
                if(player.b.inBorane){
                    player.b.boraneGainFloorN = layers.b.boraneGainFloor().max(player.b.boraneGainFloorN)
                    player.b.inBorane = false
                }
                else {
                    run(layers.be.clickables[21].onClick);
                    player.be.prestiGems = zero;
                    if(hasUpgrade("b",25)) player.b.points = zero;
                    player.b.inBorane = true
                }
            },
            style() { return { width: "800px" } },
        },
        12:{
            title() {return "重新选择生产硼烷"},
            display() {
                if (boronDisabled()) return "硼烷产能已被禁用。";
                return "上限量：" + layers.b.chooseBoraneGainMax() + "<br>已选择：" + player.b.gainBorane.length
            },
            canClick() {
            if (boronDisabled()) return false;
            const consta = [1,2,3,4,5,6]
            for (index in consta){
                if (player.b.gainBorane.includes(consta[index])) return true
            }
            return false
            },
            onClick() {
                if (boronDisabled()) return;
                player.b.gainBorane = []
            },
            style() { return { 'background-color': this.canClick()?"#992222":"#BF8F8F"} },
            unlocked(){return hasMilestone("b",3)},
        },
        13: {
            title() { return "超越"; },
            display() {
                if (boronDisabled()) return "硼烷产能已被禁用。";
                let gain = player.b.boraneGainFloorN;
                if(hasMilestone('n',2)) gain = gain.mul(player.be.prestiGems);
                gain = gain.add(1).log2().add(1).floor();
                if(player.c.inExtract) gain = gain.pow(0.666);
                if (gain.lt(1)) gain = zero;
                return "重置制取的所有内容和硼、硼烷、硼烷产能、碳、熵。<br>获得 <span style='color:#331177;text-shadow:0 0 10px'>"+format(gain)+"</span> 超越水晶。（至少需要 11500 硼烷产能）";
            },
            unlocked() { return hasUpgrade('c', 34); },
            canClick() { 
                if (boronDisabled()) return false;
                return player.b.boraneGainFloorN.gte(11500); 
            },
            onClick() {
                if (boronDisabled()) return;
                let gain = player.b.boraneGainFloorN;
                if(hasMilestone('n',2)) gain = gain.mul(player.be.prestiGems);
                gain = gain.add(1).log2().add(1).floor();
                if(player.c.inExtract) gain = gain.pow(0.666);
                if (gain.lt(1)) gain = zero;

                run(layers.b.clickables[11].onClick);
            
                player.b.inBorane = false;
                player.b.gainBorane = [];
                player.b.boraneGainFloorN = zero;
            
                player.b.borane1 = zero;
                player.b.borane2 = zero;
                player.b.borane3 = zero;
                player.b.borane4 = zero;
                player.b.borane5 = zero;
            
                player.b.points = zero;
            
                player.c.points = zero;
                player.c.entropy = zero;
            
                player.b.transcendCrystals = player.b.transcendCrystals.add(gain);
            },
            style() { 
                return { 
                    'background-color': this.canClick() ? "#7F3FFF" : "#BF8F8F",
                    'width': '200px'
                };
            }
        },
        31:{
            title() {return "选择生产癸硼烷"},
            display(){
                if (boronDisabled()) return "无法生产";
                if(player.b.gainBorane.includes(1))return "生产中"
            },
            canClick() {
            if (!player.b.gainBorane.includes(1)&&player.b.gainBorane.length<layers.b.chooseBoraneGainMax()) return true
            return false
            },
            onClick() {
                player.b.gainBorane.push(1)
            },
            style() { return { 'background-color': this.canClick()?"#FF3F3F":"#BF8F8F"} },
            unlocked(){return hasMilestone("b",3)},
        },
        32:{
            title() {return "选择生产己硼烷"},
            display(){
                if (boronDisabled()) return "无法生产";
                if(player.b.gainBorane.includes(2))return "生产中"
            },
            canClick() {
            if (!player.b.gainBorane.includes(2)&&player.b.gainBorane.length<layers.b.chooseBoraneGainMax()) return true
            return false
            },
            onClick() {
                player.b.gainBorane.push(2)
            },
            style() { return { 'background-color': this.canClick()?"#FF7F3F":"#BF8F8F"} },
            unlocked(){return hasMilestone("b",4)},
        },
        33:{
            title() {return "选择生产戊硼烷"},
            display(){
                if (boronDisabled()) return "无法生产";
                if(player.b.gainBorane.includes(3))return "生产中"
            },
            canClick() {
            if (!player.b.gainBorane.includes(3)&&player.b.gainBorane.length<layers.b.chooseBoraneGainMax()) return true
            return false
            },
            onClick() {
                player.b.gainBorane.push(3)
            },
            style() { return { 'background-color': this.canClick()?"#FFFF3F":"#BF8F8F"} },
            unlocked(){return hasMilestone("b",5)},
        },
        41:{
            title() {return "选择生产丁硼烷"},
            display(){
                if (boronDisabled()) return "无法生产";
                if(player.b.gainBorane.includes(4))return "生产中"
            },
            canClick() {
            if (!player.b.gainBorane.includes(4)&&player.b.gainBorane.length<layers.b.chooseBoraneGainMax()) return true
            return false
            },
            onClick() {
                player.b.gainBorane.push(4)
            },
            style() { return { 'background-color': this.canClick()?"#3FFF3F":"#BF8F8F"} },
            unlocked(){return hasMilestone("b",6)},
        },
        42:{
            title() {return "选择生产乙硼烷"},
            display(){
                if (boronDisabled()) return "无法生产";
                if(player.b.gainBorane.includes(5))return "生产中"
            },
            canClick() {
            if (!player.b.gainBorane.includes(5)&&player.b.gainBorane.length<layers.b.chooseBoraneGainMax()) return true
            return false
            },
            onClick() {
                player.b.gainBorane.push(5)
            },
            style() { return { 'background-color': this.canClick()?"#3F3FFF":"#BF8F8F"} },
            unlocked(){return hasMilestone("b",7)},
        },
        43:{
            title() {return "选择生产氨硼烷"},
            display(){
                if (boronDisabled()) return "无法生产";
                if(player.b.gainBorane.includes(6))return "生产中"
            },
            canClick() {
            if (!player.b.gainBorane.includes(6) && player.b.gainBorane.length < layers.b.chooseBoraneGainMax()) return true
                return false
            },
            onClick() {
                player.b.gainBorane.push(6)
            },
            style() { return { 'background-color': this.canClick()?"#FF3FBF":"#BF8F8F" } },
            unlocked(){ return totalAmmoniaTier() >= 3 },
        },
    },
    boraneGainFloor(){
        if (boronDisabled()) return zero;
        let gain = zero
        if(player.b.inBorane) gain = player.h.balloon.mul(player.he.temPoint.add(1).log10().add(1))
        if(player.b.inBorane&&hasUpgrade("b",25)) gain = gain.mul(upgradeEffect("b",25))
        if(player.b.inBorane&&hasUpgrade("b",35)) gain = gain.mul(upgradeEffect("b",35))
        if(player.b.inBorane&&hasUpgrade("b",45)) gain = gain.mul(upgradeEffect("b",45))
        if(player.b.inBorane&&hasMilestone("n",2)) gain = gain.mul(player.be.prestiGems)
        if(player.b.inBorane&&hasAchievement("a",41)) gain = gain.mul(achievementEffect("a",41))
        if(player.b.inBorane&&hasMilestone("he",12)) gain = gain.mul(layers.he.temPointEffect8())
        if(player.b.inBorane&&hasMilestone("c",9)) gain = gain.mul(player.c.oil.add(1).pow(player.c.oil).add(1).log2().add(1))
        if(player.b.inBorane&&hasUpgrade("o",24)) gain = gain.mul(upgradeEffect("o",24))
        if(player.b.inBorane&&hasUpgrade("n",21)) gain = gain.mul(upgradeEffect("n",21))
        if(player.c.inExtract) gain = gain.pow(0.666)
        return gain
    },
    boraneGain(num){
        if (boronDisabled()) return zero;
        let gain = one
        if(!player.b.gainBorane.includes(num)) return zero  
        if(num==1){gain = gain.mul(player.b.boraneGainFloorN)}
        if(num==1&&hasUpgrade("n",23))gain = gain.mul(player.b.boraneGainFloorN.add(1).mul(2).add(1))
        if(num==1&&fluorineBoronCompleted())gain = gain.mul(player.b.boraneGainFloorN.add(1).pow(2).add(1))
        if(num==2)gain = gain.mul(player.b.boraneGainFloorN.add(1).log2().add(1))
        if(num==2&&hasUpgrade("b",52))gain = gain.mul(player.b.boraneGainFloorN.add(1).mul(2).add(1).log2().add(1))
        if(num==2&&hasUpgrade("p",77))gain = gain.mul(player.b.boraneGainFloorN.add(1).pow(2).add(1).log2().add(1))
        if(num==2&&hasUpgrade("n",23))gain = gain.mul(player.b.boraneGainFloorN.add(1).factorial().add(1).log2().add(1))
        if(num==2&&fluorineBoronCompleted())gain = gain.mul(player.b.boraneGainFloorN.add(1).pow(player.b.boraneGainFloorN).add(1).log2().add(1))
        if(num==3)gain = gain.mul(player.b.boraneGainFloorN.add(1).ln().add(1))
        if(num==3&&hasUpgrade("b",53))gain = gain.mul(player.b.boraneGainFloorN.add(1).mul(2).add(1).ln().add(1))
        if(num==3&&hasUpgrade("p",77))gain = gain.mul(player.b.boraneGainFloorN.add(1).pow(2).add(1).ln().add(1))
        if(num==3&&hasUpgrade("n",23))gain = gain.mul(player.b.boraneGainFloorN.add(1).factorial().add(1).ln().add(1))
        if(num==3&&fluorineBoronCompleted())gain = gain.mul(player.b.boraneGainFloorN.add(1).pow(player.b.boraneGainFloorN).add(1).ln().add(1))
        if(num==4)gain = gain.mul(player.b.boraneGainFloorN.add(1).log10().add(1))
        if(num==4&&hasUpgrade("b",54))gain = gain.mul(player.b.boraneGainFloorN.add(1).mul(2).add(1).log10().add(1))
        if(num==4&&hasUpgrade("p",77))gain = gain.mul(player.b.boraneGainFloorN.add(1).pow(2).add(1).log10().add(1))
        if(num==4&&hasUpgrade("n",23))gain = gain.mul(player.b.boraneGainFloorN.add(1).factorial().add(1).log10().add(1))
        if(num==4&&fluorineBoronCompleted())gain = gain.mul(player.b.boraneGainFloorN.add(1).pow(player.b.boraneGainFloorN).add(1).log10().add(1))
        if(num==5)gain = gain.mul(player.b.boraneGainFloorN.add(1).log2().add(1).log2().add(1))
        if(num==5&&hasUpgrade("b",55))gain = gain.mul(player.b.boraneGainFloorN.add(1).mul(2).add(1).log2().add(1).log2().add(1))
        if(num==5&&hasUpgrade("p",77))gain = gain.mul(player.b.boraneGainFloorN.add(1).pow(2).add(1).log2().add(1).log2().add(1))
        if(num==5&&hasUpgrade("n",23))gain = gain.mul(player.b.boraneGainFloorN.add(1).factorial().add(1).log2().add(1).log2().add(1))
        if(num==5&&fluorineBoronCompleted())gain = gain.mul(player.b.boraneGainFloorN.add(1).pow(player.b.boraneGainFloorN).add(1).log2().add(1).log2().add(1))
        if(num==6)gain = gain.mul(player.b.boraneGainFloorN.add(1).ln().add(1).ln().add(1))
        if(num==6&&hasUpgrade("b",55))gain = gain.mul(player.b.boraneGainFloorN.add(1).mul(2).add(1).add(1).ln().add(1).ln().add(1))
        if(num==6&&hasUpgrade("p",77))gain = gain.mul(player.b.boraneGainFloorN.add(1).pow(2).add(1).add(1).ln().add(1).ln().add(1))
        if(num==6&&hasUpgrade("n",23))gain = gain.mul(player.b.boraneGainFloorN.add(1).factorial().add(1).ln().add(1).ln().add(1))
        if(num==6&&fluorineBoronCompleted())gain = gain.mul(player.b.boraneGainFloorN.add(1).pow(player.b.boraneGainFloorN).add(1).ln().add(1).ln().add(1))
        return gain
    },
    chooseBoraneGainMax(){
        let num = 1;
        if (hasUpgrade("b",24)&&!hasMilestone("c",5)) num += 1;
        if (hasUpgrade("n",23)) num = 6;
        return num;
    },
    update(diff){
        // ---- 全面防御性初始化 ----
            if (!player.b) {
                player.b = layers.b.startData();
                    } else {
                const defaults = layers.b.startData();
                for (let key in defaults) {
                    if (!(key in player.b) || player.b[key] === undefined) {
                        player.b[key] = defaults[key];
                    } else if (defaults[key] instanceof Decimal && !(player.b[key] instanceof Decimal)) {
                        player.b[key] = new Decimal(player.b[key] || 0);
                    }
                }
            }

        // ===== 原有更新代码 =====
        player.b.borane1 = player.b.borane1.add(layers.b.boraneGain(1).mul(diff))
        player.b.borane2 = player.b.borane2.add(layers.b.boraneGain(2).mul(diff))
        player.b.borane3 = player.b.borane3.add(layers.b.boraneGain(3).mul(diff))
        player.b.borane4 = player.b.borane4.add(layers.b.boraneGain(4).mul(diff))
        player.b.borane5 = player.b.borane5.add(layers.b.boraneGain(5).mul(diff))
        player.b.borane6 = player.b.borane6.add(layers.b.boraneGain(6).mul(diff))
        if (hasMilestone("b", 1)) {
            let gain = layers.be.prestiGemsGet();
            if (gain.gt(0)) {
                player.be.prestiGems = player.be.prestiGems.add(gain.mul(diff));
            }
        }
        if (hasMilestone("b", 2)) {
            player.he.temPointUpTime = layers.he.addtemPointUpTime();
        }
        if (hasMilestone('b', 4)) {
            if (tmp.p && tmp.p.buyables && tmp.p.buyables[13] && tmp.p.buyables[13].unlocked && tmp.p.buyables[13].canBuy) {
                buyBuyable("p", 13);
            }
        }
        // ===== 氟化-硼效果：制取外自动获得硼烷产能 =====
        if (fluorineBoronCompleted() && !player.b.inBorane && !boronDisabled()) {
            let auto = player.h.balloon.mul(player.he.temPoint.pow(0.0066686));
            if (auto.gt(player.b.boraneGainFloorN)) {
                player.b.boraneGainFloorN = auto;
            }
        }
    },
    tabFormat:{
        "里程碑": {   
            content: [
                "main-display",
                "prestige-button",
                ["display-text",
                    function(){return "你有 <span style='color:#FFDD00;text-shadow:0 0 10px'>"+format(player.he.temPoint)+"</span> 温度点"}],
                "milestones"
            ],
            unlocked(){return player.b.unlocked}
        },
        "制取": {   
            content: [
                "main-display","prestige-button",
                ["display-text",
                    function(){return "你有 <span style='color:#FFDD00;text-shadow:0 0 10px'>"+format(player.he.temPoint)+"</span> 温度点"}],
                ["display-text", function() {
                    if(hasUpgrade("c",34))return "你有 <span style='color:#7F3FFF;text-shadow:0 0 10px'>" + format(player.b.transcendCrystals) + "</span> 超越水晶";
                }],
                "clickables",
                ["upgrades",[6,8,9]]
            ],
            unlocked(){return hasMilestone("b",3)}
        },
        "升级": {   
            content: [
                "main-display","prestige-button",
                ["display-text",
                    function(){return "你有 <span style='color:#FFDD00;text-shadow:0 0 10px'>"+format(player.he.temPoint)+"</span> 温度点"}],
                ["display-text",function(){
                    let text1 = "";let text2 = "";let text3= "";let text4 = "";let text5 = "";let text6 = "";

                    function prodGlow(color, num) {
                        const producing = (player.b.gainBorane || []).includes(num);
                        if (producing) {
                            return "text-shadow:0 0 20px " + color + ";";
                        }
                    }

                    if(hasMilestone("b",3))text1 = "你有 <span style='color:#FF3F3F;"+prodGlow("#FF3F3F",1)+"'>"+format(player.b.borane1)+"</span> 癸硼烷<br>你的癸硼烷产量为 <span style='color:#FF3F3F;"+prodGlow("#FF3F3F",1)+"'>"+format(layers.b.boraneGain(1))+"</span> / s"
                    if(hasMilestone("b",4))text2 = "你有 <span style='color:#FF7F3F;"+prodGlow("#FF7F3F",2)+"'>"+format(player.b.borane2)+"</span> 己硼烷<br>你的己硼烷产量为 <span style='color:#FF7F3F;"+prodGlow("#FF7F3F",2)+"'>"+format(layers.b.boraneGain(2))+"</span> / s"
                    if(hasMilestone("b",5))text3 = "你有 <span style='color:#FFFF3F;"+prodGlow("#FFFF3F",3)+"'>"+format(player.b.borane3)+"</span> 戊硼烷<br>你的戊硼烷产量为 <span style='color:#FFFF3F;"+prodGlow("#FFFF3F",3)+"'>"+format(layers.b.boraneGain(3))+"</span> / s"
                    if(hasMilestone("b",6))text4 = "你有 <span style='color:#3FFF3F;"+prodGlow("#3FFF3F",4)+"'>"+format(player.b.borane4)+"</span> 丁硼烷<br>你的丁硼烷产量为 <span style='color:#3FFF3F;"+prodGlow("#3FFF3F",4)+"'>"+format(layers.b.boraneGain(4))+"</span> / s"
                    if(hasMilestone("b",7))text5 = "你有 <span style='color:#3F3FFF;"+prodGlow("#3F3FFF",5)+"'>"+format(player.b.borane5)+"</span> 乙硼烷<br>你的乙硼烷产量为 <span style='color:#3F3FFF;"+prodGlow("#3F3FFF",5)+"'>"+format(layers.b.boraneGain(5))+"</span> / s"
                    if(totalAmmoniaTier() >= 3) text6 = "你有 <span style='color:#FF3FBF;"+prodGlow("#FF3FBF",6)+"'>"+format(player.b.borane6)+"</span> 氨硼烷<br>你的氨硼烷产量为 <span style='color:#FF3FBF;"+prodGlow("#FF3FBF",6)+"'>"+format(layers.b.boraneGain(6))+"</span> / s"
                    return text1 + "<br>" + text2 + "<br>" + text3 + "<br>" + text4 + "<br>" + text5 + "<br>" + text6
                }],["upgrades",[1,2,3,4,5,7]]
            ],
            unlocked(){return hasMilestone("b",3)}
        },
    },
    style: {
        background: "linear-gradient(135deg, #000000, #1F0000)",
        minHeight: "100vh"
    },
},)
addLayer("c", {
    name: "c",
    symbol: "C",
    position: 2, 
    startData() { return {
        unlocked: false,
        points: zero,
        entropy: zero,
        inExtract: false,
        oil: zero,
    }},
    branches: ["h"],
    color: "#555555",
    requires: new Decimal(1e100),
    resource: "碳",
    baseResource: "氢能",
    baseAmount() {return player.h.power},
    type: "normal", 
    exponent() {
        let exp = 0.5;
        if (hasMilestone('c', 12)) {
            exp -= 0.25;
        }
        return exp
    },
    marked(){ return fluorineCarbonCompleted()
        ? { symbol: "F", color: "#7FFF3F" }
        : false; },
    gainMult() {
        let mult = one
        if(hasUpgrade('c', 11)) mult = mult.mul(upgradeEffect('c', 11));
        if (hasUpgrade('b', 44)) mult = mult.mul(upgradeEffect('b', 44));
        if(hasAchievement('a', 33)) mult = mult.mul(achievementEffect('a', 33));
        if(hasMilestone('c', 12)) mult = mult.mul(player.c.points.add(1).pow(player.c.oil).add(1).log2().add(1));
        if(hasUpgrade('o', 24)) mult = mult.mul(upgradeEffect('o', 24));
        if(hasUpgrade('o', 32)) mult = mult.mul(upgradeEffect('o', 32));
        if(hasUpgrade('n', 22)) mult = mult.mul(upgradeEffect('n', 22));
        if(totalAmmoniaTier() >= 2) mult = mult.mul(n(totalAmmoniaTier() + 1).pow(64).add(1));
        if(hasUpgrade('b', 72)) mult = mult.mul(upgradeEffect('b', 72));
        if (hasUpgrade("li", 153)) mult = mult.mul(layers.li.LiboostH());
        if (hasUpgrade("li", 153)) mult = mult.mul(layers.li.LiboostHpower());
        if (hasUpgrade("li", 153)) mult = mult.mul(layers.li.LiboostPoints());
        if (hasUpgrade("li", 153)) mult = mult.mul(layers.li.LiboostElectrons());
        if (hasUpgrade("li", 153)) mult = mult.mul(layers.li.LiboostCap());
        if (hasUpgrade("li", 153)) mult = mult.mul(layers.li.LiboostPhotons());
        if (fluorineCarbonCompleted()) mult = mult.mul(10);
        if(hasUpgrade('f', 21)) mult = mult.mul(upgradeEffect('f', 21));
        return mult
    },
    gainExp() {
        let exp = one
        if(player.c.inExtract) exp = exp.mul(0.666)
        return exp
    },
    row: 2,
    layerShown(){return player.c.unlocked||hasUpgrade("b",15)},
    passiveGeneration(){
        let a = zero
        if(hasMilestone("n",5)) a = one
        return a
    },
    resetsNothing(){
        return hasMilestone("b",3)
    },
    hotkeys: [
        {key: "c", description: "C: 进行一次碳重置", onPress(){if(canReset(this.layer)) doReset(this.layer)}},
    ],
    getEntropyGain() {
        if (carbonDisabled()) return zero;
        let gain = one;
        if (hasUpgrade('c', 31)) gain = gain.mul(upgradeEffect('c', 31));
        if (hasUpgrade('c', 32)) gain = gain.mul(upgradeEffect('c', 32));
        if (hasUpgrade('c', 33)) gain = gain.mul(upgradeEffect('c', 33));
        if (hasUpgrade('b', 34)) gain = gain.mul(upgradeEffect('b', 34));
        if(hasAchievement('a', 34)) gain = gain.mul(achievementEffect('a', 34));
        if(hasMilestone('he', 13)) gain = gain.mul(layers.he.temPointEffect9());
        if(hasMilestone('c', 13)) gain = gain.mul(player.c.oil.add(1).pow(player.c.oil).add(1).log10().add(1));
        if (hasUpgrade('n', 24)) gain = gain.mul(upgradeEffect('n', 24));
        if (hasUpgrade('n', 31)) gain = gain.mul(upgradeEffect('n', 31));
        if(player.c.inExtract) gain = gain.pow(0.666);
        return gain;
    },
    update(diff){
        let count = getBuyableAmount('c', 11).toNumber();
        if (hasMilestone("c", 10) && count > 0) count = 1;
        if (count > 0) player.c.entropy = player.c.entropy.add(layers.c.getEntropyGain().mul(count).mul(diff));
    },
    upgrades:{
        11:{
            title:"CCB",
            description:"硼加成碳。",
            effect(){
                let exp = hasUpgrade('li', 141) ? player.b.points.add(1).pow(0.5).add(1) : 0.9;
                let effect = player.b.points.add(1).pow(exp).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(1),
            unlocked(){return player.c.unlocked},
        },
        12:{
            title:"离子化",
            description:"加成锂的第四个效果。",
            cost: new Decimal(200),
            unlocked(){return hasUpgrade("c",11)},
        },
        13:{
            title:"甲烷",
            description:"移除氢能的软上限。",
            cost: new Decimal(66686),
            unlocked(){return hasUpgrade("c",12)},
        },
        14:{
            title:"这是一条单行道......",
            description:"解锁熵。",
            cost: new Decimal(1e96),
            unlocked(){return hasUpgrade("c",13)},
        },
        21:{
            title:"热力学",
            description:"熵加成中微子。",
            effect(){
                let effect = player.c.entropy.pow(player.c.entropy.add(1).log10().add(1))
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(10),
            unlocked(){return player.c.entropy.gte(10)||hasUpgrade('c',[this.id])},
            currencyDisplayName: "熵",
            currencyInternalName: "entropy",
            currencyLayer: "c",
        },
        22:{
            title:"热机",
            description:"熵加成氢。",
            effect(){
                let effect = player.c.entropy.pow(player.c.entropy.add(1).log2().add(1).log2().add(1))
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(200),
            unlocked(){return hasUpgrade('c',21)},
            currencyDisplayName: "熵",
            currencyInternalName: "entropy",
            currencyLayer: "c",
        },
        23:{
            title:"电热",
            description:"熵加成电子。",
            effect(){
                let effect = player.c.entropy.add(1).log2().add(1).floor()
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(3000),
            unlocked(){return hasUpgrade('c',22)},
            currencyDisplayName: "熵",
            currencyInternalName: "entropy",
            currencyLayer: "c",
        },
        24:{
            title:"碳-13",
            description:"解锁自动点击者。",
            cost: new Decimal(40000),
            unlocked(){return hasUpgrade('c',23)},
            currencyDisplayName: "熵",
            currencyInternalName: "entropy",
            currencyLayer: "c",
        },
        31:{
            title:"新的开始",
            description:"硼加成熵。",
            effect(){
                let exp = fluorineCarbonCompleted() ? 0.9 : 0.8;
                let effect = player.b.points.add(1).pow(exp).add(1).floor()
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(20),
            unlocked(){return hasUpgrade('c',21)},
            currencyDisplayName: "熵",
            currencyInternalName: "entropy",
            currencyLayer: "c",
        },
        32:{
            title:"热能",
            description:"碳加成熵。",
            effect(){
                let effect = player.c.points.add(1).log2().add(1).log2().add(1).floor()
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(300),
            unlocked(){return hasUpgrade('c',22)&&hasUpgrade('c',31)},
            currencyDisplayName: "熵",
            currencyInternalName: "entropy",
            currencyLayer: "c",
        },
        33:{
            title:"碳-12",
            description:"铍加成熵。",
            effect(){
                let effect = player.be.points.add(1).log2().add(1).log2().add(1).floor()
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            cost: new Decimal(4000),
            unlocked(){return hasUpgrade('c',23)&&hasUpgrade('c',32)},
            currencyDisplayName: "熵",
            currencyInternalName: "entropy",
            currencyLayer: "c",
        },
        34:{
            title:"碳-14",
            description:"解锁超越。",
            cost: new Decimal(1000000),
            unlocked(){return hasUpgrade('c',24)&&hasUpgrade('c',33)},
            currencyDisplayName: "熵",
            currencyInternalName: "entropy",
            currencyLayer: "c",
        },
    },
    clickables: {
        11: {
            title: "获取熵",
            display() {
                if (carbonDisabled()) return "熵已被禁用。";
                let gain = layers.c.getEntropyGain();
                return "点击以获得 <span style='color:#BBBBBB;text-shadow:0 0 10px'>"+format(gain)+"</span> 熵。";
            },
            unlocked() { return hasUpgrade('c', 14); },
            canClick() { 
                if (carbonDisabled()) return false;
                return true; 
            },
            onClick() {
                if (carbonDisabled()) return;
                player.c.entropy = player.c.entropy.add(layers.c.getEntropyGain());
            },
        },
        21:{
            title() {return "提炼"},
            display() {
                let text = "当前状态：" + (player.c.inExtract?"进行中":"闲置") + "<br>重置超越的所有内容与光子，超越水晶。<br>提炼削弱这些重置的非静态资源^0.666。<br>结束制取时，硼和电能加成原油。<br>当前原油：<span style='color:#111111;text-shadow:0 0 10px'>"+format(player.c.oil)+"</span> <br>当前效果：获得 <span style='color:#111111;text-shadow:0 0 10px'>"+format(layers.c.oilGainFloor())+"</span> 原油<br>增加 <span style='color:#111111;text-shadow:0 0 10px'>"+format(layers.c.oilGainFloor().sub(player.c.oil).max(0))+"</span> 原油"
                return text
            },
            canClick() {return true},
            onClick() {
                if(player.c.inExtract){
                    player.c.oil = layers.c.oilGainFloor().max(player.c.oil)
                    player.c.inExtract = false
                }
                else {
                    run(layers.b.clickables[13].onClick);
                    player.p.photons = zero
                    player.b.transcendCrystals = zero
                    player.c.inExtract = true
                }
            },
            style() { return { width: "800px" } },
        },
    },
    buyables: {
        11: {
            title: "自动点击者",
            cost(x) {
                let cost = new Decimal(1e100).mul(Decimal.pow(2, x));
                if (hasUpgrade("p", 88)) cost = cost.div(upgradeEffect("p", 88));
                return cost;
            },
            display() {
                if (carbonDisabled()) return "熵已被禁用。";
                return "自动点击获取熵。<br>价格：" + format(this.cost()) + "碳<br>当前数量：" + format(getBuyableAmount(this.layer, this.id)) + "<br>当前效果：每秒自动点击 " + format(this.effect()) + " 次";
            },
            canAfford() { 
                if (carbonDisabled()) return false;
                return player.c.points.gte(this.cost()); 
            },
            buy() {
                player.c.points = player.c.points.sub(this.cost());
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1));
            },
            effect(x) {
                if (hasMilestone("c", 10) && x.gt(0)) return one;
                return x;
            },
            purchaseLimit() {
                if (hasUpgrade("p", 84)) return new Decimal(Infinity);
                return new Decimal(12);
            },
            unlocked() { return hasUpgrade('c', 24); }
        }
    },
    milestones:{
        1:{
            requirementDescription: "765 原油",
            effectDescription: "减益：氢能 / √8；解锁石油气与新的电子升级。",
            done(){return player.c.oil.gte(765)},
            unlocked(){return player.c.oil.gte(1)},
        },
        2:{
            requirementDescription: "865 原油",
            effectDescription: "减益：氦的指数+0.25；解锁石油醚。",
            done(){return player.c.oil.gte(865)},
            unlocked(){return hasMilestone("c",1)},
        },
        3:{
            requirementDescription: "1215 原油",
            effectDescription: "减益：移除 电容增幅；解锁汽油。",
            done(){return player.c.oil.gte(1215)},
            unlocked(){return hasMilestone("c",2)},
        },
        4:{
            requirementDescription: "1295 原油",
            effectDescription: "减益：反转 电子加速 的效果；解锁煤油。",
            done(){return player.c.oil.gte(1295)},
            unlocked(){return hasMilestone("c",3)},
        },
        5:{
            requirementDescription: "1325 原油",
            effectDescription: "减益：取消 己硼烷助力氦 的第二个效果；解锁柴油。",
            done(){return player.c.oil.gte(1325)},
            unlocked(){return hasMilestone("c",4)},
        },
        6:{
            requirementDescription: "1585 原油",
            effectDescription: "减益：反转 电子加速 II 的效果；解锁润滑油。",
            done(){return player.c.oil.gte(1585)},
            unlocked(){return hasMilestone("c",5)},
        },
        7:{
            requirementDescription: "1685 原油",
            effectDescription: "减益：所有基于总研究点的升级无效化；解锁凡士林和新的电子升级。",
            done(){return player.c.oil.gte(1685)},
            unlocked(){return hasMilestone("c",6)},
        },
        8:{
            requirementDescription: "1805 原油",
            effectDescription: "减益：移除 爆炸气球；解锁石蜡。",
            done(){return player.c.oil.gte(1805)},
            unlocked(){return hasMilestone("c",7)},
        },
        9:{
            requirementDescription: "2035 原油",
            effectDescription: "减益：移除 爆炸氦气球；解锁沥青和新的光子升级。",
            done(){return player.c.oil.gte(2035)},
            unlocked(){return hasMilestone("c",8)},
        },
        10:{
            requirementDescription: "7777 原油",
            effectDescription: "减益：自动点击者的点击倍率在任何时候都为1；解锁人造原油。",
            done(){return player.c.oil.gte(7777)},
            unlocked(){return hasMilestone("c",9)},
        },
        11:{
            requirementDescription: "10234 原油",
            effectDescription: "减益：移除 氦-4；解锁煤焦油。",
            done(){return player.c.oil.gte(10234)},
            unlocked(){return hasMilestone("c",10)},
        },
        12:{
            requirementDescription: "11451 原油",
            effectDescription: "减益：移除 氦-3；解锁木焦油和新的氧升级。",
            done(){return player.c.oil.gte(11451)},
            unlocked(){return hasMilestone("c",11)},
        },
        13:{
            requirementDescription: "17900 原油",
            effectDescription: "减益：碳的指数-0.25；解锁粗氨水和新的氧升级。",
            done(){return player.c.oil.gte(17900)},
            unlocked(){return hasMilestone("c",12)},
        },
        14:{
            requirementDescription: "1500000 原油",
            effectDescription: "减益：削弱 温度点效果|蓐收；解锁精氨水和合成氨。",
            done(){return player.c.oil.gte(1500000)},
            unlocked(){return hasMilestone("c",13)},
        },
        15:{
            requirementDescription: "2000000 原油",
            effectDescription: "减益：超级削弱第 2-4 个温度点效果；解锁乙醇和新的超越升级。",
            done(){return player.c.oil.gte(2000000)},
            unlocked(){return hasMilestone("c",14)},
        },
        16:{
            requirementDescription: "2222222 原油",
            effectDescription: "减益：削弱锂的第三个效果；解锁甲醇。",
            done(){return player.c.oil.gte(222222)},
            unlocked(){return hasMilestone("c",15)},
        },
        17:{
            requirementDescription: "2250000 原油",
            effectDescription: "减益：削弱氢能的指数；解锁水。",
            done(){return player.c.oil.gte(2250000)},
            unlocked(){return hasMilestone("c",16)},
        },
    },
    oilGainFloor(){
        let gain = zero
        if(player.c.inExtract) gain = player.b.points.mul(player.li.currentElectricity.add(1).log2().add(1))
        return gain
    },
    tabFormat: {
        "主页": {
            content: [
                "main-display",
                "prestige-button",
                ["display-text",
                    function(){ return "你有 <span style='color:#FF66DD;text-shadow:0 0 10px'>"+format(player.h.power)+"</span> 氢能"; }
                ],
                ["upgrades",[1]]
            ],
            unlocked(){ return true; }
        },
        "熵": {
            content: [
                "main-display",
                "prestige-button",
                ["display-text",
                    function(){ return "你有 <span style='color:#FF66DD;text-shadow:0 0 10px'>"+format(player.h.power)+"</span> 氢能"; }
                ],
                "buyables",
                ["clickables",[1]],
                ["display-text", function() {
                    return "你有 <span style='color:#555555;text-shadow:0 0 10px'>" + format(player.c.entropy) + "</span> 熵";
                }],
                ["upgrades",[2,3]]
            ],
            unlocked(){ return hasUpgrade('c', 14); }
        },
        "原油": {
            content: [
                "main-display",
                "prestige-button",
                ["display-text",
                    function(){ return "你有 <span style='color:#FF66DD;text-shadow:0 0 10px'>"+format(player.h.power)+"</span> 氢能"; }
                ],
                ["clickables",[2]],
                ["display-text","注：每一个原油里程碑都会给你一个减益和一种新的原油副产品！"],
                ["display-text",
                    function(){ if(hasMilestone("c",1)) return "石油气：加成电子 <span style='color:#7777FF;text-shadow:0 0 10px'>"+format(player.c.entropy.add(1).pow(player.c.oil).add(1).log2().add(1).floor())+"</span> 倍"; }
                ],
                ["display-text",
                    function(){ if(hasMilestone("c",2)) return "石油醚：加成温度点 <span style='color:#FFDD00;text-shadow:0 0 10px'>"+format(player.c.entropy.pow(player.c.entropy.add(1).log2().add(1)))+"</span> 倍"; }
                ],
                ["display-text",
                    function(){ if(hasMilestone("c",3)) return "汽油：加成电能上限 <span style='color:#DDDD33;text-shadow:0 0 10px'>"+format(player.c.oil.add(1).mul(2).add(1))+"</span> 倍"; }
                ],
                ["display-text",
                    function(){ if(hasMilestone("c",4)) return "煤油：加成铍 <span style='color:#55CC77;text-shadow:0 0 10px'>"+format(player.c.oil.add(1).pow(player.c.oil.add(1).log2().add(1)))+"</span> 倍"; }
                ],
                ["display-text",
                    function(){ if(hasMilestone("c",5)) return "柴油：降低硼价格 / <span style='color:#992222;text-shadow:0 0 10px'>"+format(player.c.points.pow(player.c.points.add(1).log2().add(1).log2().add(1)))+"</span> "; }
                ],
                ["display-text",
                    function(){ if(hasMilestone("c",6)) return "润滑油：降低锂价格 / <span style='color:#DD0033;text-shadow:0 0 10px'>"+format(player.c.entropy.pow(player.c.entropy.add(1).ln().add(1)))+"</span> "; }
                ],
                ["display-text",
                    function(){ if(hasMilestone("c",7)) return "凡士林：加成中微子 <span style='color:#FFFFFF;text-shadow:0 0 10px'>"+format(player.c.oil.pow(player.c.entropy).add(1).log2().add(1))+"</span> 倍"; }
                ],
                ["display-text",
                    function(){ if(hasMilestone("c",8)) return "石蜡：降低氦价格 / <span style='color:#FFBBDD;text-shadow:0 0 10px'>"+format(player.c.oil.add(1).pow(player.c.oil))+"</span> "; }
                ],
                ["display-text",
                    function(){ if(hasMilestone("c",9)) return "沥青：加成硼烷产能 <span style='color:#992222;text-shadow:0 0 10px'>"+format(player.c.oil.add(1).pow(player.c.oil).add(1).log2().add(1))+"</span> 倍"; }
                ],
                ["display-text",
                    function(){ if(hasMilestone("c",10)) return "人造原油：加成光子 <span style='color:#FFFF7F;text-shadow:0 0 10px'>"+format(player.c.oil.add(1).pow(player.c.oil).add(1).ln().add(1))+"</span> 倍"; }
                ],
                ["display-text",
                    function(){ if(hasMilestone("c",11)) return "煤焦油：加成氢 <span style='color:#FF66DD;text-shadow:0 0 10px'>"+format(player.c.oil.pow(player.c.points).add(1).log2().add(1))+"</span> 倍"; }
                ],
                ["display-text",
                    function(){ if(hasMilestone("c",12)) return "木焦油：加成碳 <span style='color:#555555;text-shadow:0 0 10px'>"+format(player.c.points.add(1).pow(player.c.oil).add(1).log2().add(1))+"</span> 倍"; }
                ],
                ["display-text",
                    function(){ if(hasMilestone("c",13)) return "粗氨水：加成熵 <span style='color:#555555;text-shadow:0 0 10px'>"+format(player.c.oil.add(1).pow(player.c.oil).add(1).log10().add(1))+"</span> 倍"; }
                ],
                ["display-text",
                    function(){ if(hasMilestone("c",14)) return "精氨水：加成氢能 <span style='color:#FF66DD;text-shadow:0 0 10px'>"+format(pala(player.c.oil,player.c.oil.add(1).log2().add(1)).add(1).log(2).add(1))+"</span> 倍"; }
                ],
                ["display-text",
                    function(){ if(hasMilestone("c",15)) return "乙醇：降低氖价格 / <span style='color:#FF6600;text-shadow:0 0 10px'>"+format(player.c.oil.add(1).pow(2).add(1))+"</span> "; }
                ],
                ["display-text",
                    function(){ if(hasMilestone("c",16)) return "甲醇：加成氮 <span style='color:#FFFFFF;text-shadow:0 0 10px'>"+format(player.c.entropy.add(1).pow(2).add(1))+"</span> 倍"; }
                ],
                ["display-text",
                    function(){ if(hasMilestone("c",16)) return "水：加成已完成的成就个数 <span style='color:#FFFF3F;text-shadow:0 0 10px'>"+format(player.c.oil.add(2))+"</span> 倍"; }
                ],
            ],
            unlocked(){ return hasMilestone('n', 8); }
        },
        "原油里程碑": {
            content: [
                "main-display",
                "prestige-button",
                ["display-text",
                    function(){ return "你有 <span style='color:#FF66DD;text-shadow:0 0 10px'>"+format(player.h.power)+"</span> 氢能"; }
                ],
                ["clickables",[2]],
                ["display-text","注：每一个原油里程碑都会给你一个减益和一种新的原油副产品！"],
                "milestones",
            ],
            unlocked(){ return hasMilestone('n', 8); }
        },
    },    
    style: {
        background: "linear-gradient(135deg, #000000, #1F1F1F)",
        minHeight: "100vh"
    },
})
addLayer("n", {
    name: "n",
    symbol: "N",
    position: 1, 
    startData() { return {
        unlocked: false,
        points: zero,
        balloon: zero,
        ammoniaTier: 0,    
        ammoniaHoldTime: 0,
        hydrogenInjected: false,
        nitrogenInjected: false,
        temperatureProvided: false,
        pressureProvided: false,
        balloonMax: zero,
    }},
    branches: ["li"],
    color: "#000000",
    requires: new Decimal(1e28),
    resource: "氮",
    baseResource: "电能",
    baseAmount() {return player.li.currentElectricity},
    nodeStyle: { color: "white" },
    type: "normal", 
    exponent: 0.5, 
    marked(){ return fluorineNitrogenCompleted()
        ? { symbol: "F", color: "#7FFF3F" }
        : false; },
    gainMult() {
        let mult = one
        if (hasMilestone("n", 6)) mult = mult.mul(player.n.balloon);
        if(hasAchievement('a', 52)) mult = mult.mul(achievementEffect('a', 52));
        if(totalAmmoniaTier() >= 7) mult = mult.mul(n(totalAmmoniaTier() + 1).pow(2).add(1));
        if(hasUpgrade('n', 33)) mult = mult.mul(upgradeEffect('n', 33));
        if(hasUpgrade('n', 34)) mult = mult.mul(upgradeEffect('n', 34));
        if(hasUpgrade('n', 41)) mult = mult.mul(upgradeEffect('n', 41));
        if(hasUpgrade('n', 42)) mult = mult.mul(upgradeEffect('n', 42));
        if(hasUpgrade('n', 43)) mult = mult.mul(upgradeEffect('n', 43));
        if (fluorineNitrogenCompleted()) mult = mult.mul(10);
        if(hasUpgrade('f', 22)) mult = mult.mul(upgradeEffect('f', 22));
        if(hasMilestone('c', 16)) mult = mult.mul(player.c.entropy.add(1).pow(2).add(1));
        return mult
    },
    gainExp() {
        let exp = one
        return exp
    },
    row: 3,
    layerShown(){return player.n.unlocked||hasUpgrade("p",83)},
    passiveGeneration() {
        let a = zero
        if (hasUpgrade("n", 32)) a = a.add(1)
        return a
    },
    resetsNothing(){
        return hasMilestone("n",4)
    },
    hotkeys: [
        {key: "n", description: "N: 进行一次氮重置", onPress(){if(canReset(this.layer)) doReset(this.layer)}},
    ],
    // ========== 新增 doReset（保留里程碑） ==========
    doReset: function() {
        // ===== 添加解锁逻辑 =====
        if (!player[this.layer].unlocked) {
            player[this.layer].unlocked = true;
            needCanvasUpdate = true;
            player[this.layer].justUnlocked = true;
            setTimeout(() => {
                if (player[this.layer]) player[this.layer].justUnlocked = false;
            }, 2000);
            // 若有 unlockOrder 需要处理，可按需添加
        }
        // ===== 原有代码继续 =====
        if (!player[this.layer] || !tmp[this.layer]) return;
        if (!canReset(this.layer)) return;

        let skipReset = run(this.resetsNothing, this);

        // ---------- 安全备份（仅当需要重置时） ----------
        let backup = null;
        if (!skipReset) {
            backup = {};
            for (let layer in player) {
                if (player[layer] && typeof player[layer] === 'object') {
                    backup[layer] = {
                        milestones: Array.isArray(player[layer].milestones) ? player[layer].milestones.slice() : [],
                        achievements: Array.isArray(player[layer].achievements) ? player[layer].achievements.slice() : []
                    };
                }
            }
        }
    
        let gain = tmp[this.layer].resetGain || new Decimal(0);
        if (this.onPrestige) run(this.onPrestige, this, gain);
        addPoints(this.layer, gain);
        tmp[this.layer].baseAmount = decimalZero;

        if (skipReset) {
            updateTemp();
            updateTemp();
            return;
        }

        // ---------- 以下为正常重置逻辑（仅当 skipReset 为 false 时执行） ----------
        let row = this.row;
        for (let layerResetting in layers) {
            if (row >= layers[layerResetting].row) {
                completeChallenge(layerResetting);
            }
        }

        player.points = getStartPoints();

        let keep = ['milestones', 'achievements'];
        for (let x = 0; x <= maxRow; x++) {
            for (let lr in ROW_LAYERS[x]) {
                if (lr !== this.layer && lr !== "b") {   // 跳过B层
                    layerDataReset(lr, keep);
                }
            }
        }
        for (let r in OTHER_LAYERS) {
            for (let lr in OTHER_LAYERS[r]) {
                if (lr !== this.layer) {
                    if (lr === "p") {
                        let savedGluon = player.p.buyables && player.p.buyables[21] ? player.p.buyables[21] : zero;
                        let savedForce = player.p.gluonForce || zero;
                        let savedPUpgrades = player.p.upgrades ? player.p.upgrades.filter(id => Number(id) >= 100) : [];
                        
                        layerDataReset(lr, keep);
                        
                        player.p.buyables[21] = savedGluon;
                        player.p.gluonForce = savedForce;
                        player.p.upgrades = savedPUpgrades;
                    } else {
                        layerDataReset(lr, keep);
                    }
                }
            }
        }

        player[this.layer].resetTime = 0;

        if (backup) {
            for (let layer in backup) {
                if (player[layer]) {
                    if (backup[layer].milestones) {
                        player[layer].milestones = backup[layer].milestones;
                    }
                    if (backup[layer].achievements) {
                        player[layer].achievements = backup[layer].achievements;
                    }
                }
            }
        }

        updateTemp();
        updateTemp();
    },
    milestones:{
        1:{
            requirementDescription: "1 氮",
            effectDescription: "第四行重置不重置里程碑和硼，并大幅优化 温度点效果|句芒 的公式。",
            done(){return player.n.points.gte(1)},
            unlocked(){return player.n.unlocked},
        },
        2:{
            requirementDescription: "100 氮",
            effectDescription: "转生宝石加成硼烷产能和超越水晶。",
            done(){return player.n.points.gte(100)},
            unlocked(){return hasMilestone("n",1)},
        },
        3:{
            requirementDescription: "1000 氮",
            effectDescription: "回调温度的公式，但是解锁新的氦里程碑。",
            done(){return player.n.points.gte(1000)},
            unlocked(){return hasMilestone("n",2)},
        },
        4:{
            requirementDescription: "10000 氮",
            effectDescription: "第四行不再重置任何东西。",
            done(){return player.n.points.gte(10000)},
            unlocked(){return hasMilestone("n",3)},
        },
        5:{
            requirementDescription: "100000 氮",
            effectDescription: "自动获取重置时的 100% 碳 /s。",
            done(){return player.n.points.gte(100000)},
            unlocked(){return hasMilestone("n",4)},
        },
        6:{
            requirementDescription: "1000000 氮",
            effectDescription: "解锁氮气球。",
            done(){return player.n.points.gte(1000000)},
            unlocked(){return hasMilestone("n",5)},
        },
        7:{
            requirementDescription: "10000000 氮",
            effectDescription: "解锁新的光子升级。",
            done(){return player.n.points.gte(10000000)},
            unlocked(){return hasMilestone("n",6)},
        },
        8:{
            requirementDescription: "1e9 氮",
            effectDescription: "解锁原油。",
            done(){return player.n.points.gte(1e9)},
            unlocked(){return hasMilestone("n",7)},
        },
        9:{
            requirementDescription: "6.7e67 氮",
            effectDescription: "解锁氮升级。",
            done(){return player.n.points.gte(6.7e67)},
            unlocked(){return hasMilestone("n",8)},
        },
    },
    upgrades:{
        11:{
            title:"氰气",
            description:"移除 氦原子核 的软上限。",
            cost: new Decimal(6.7e67),
            unlocked(){return hasMilestone("n",9)},
        },
        12:{
            title:"氰化氢",
            description:"移除 氢离子 的软上限。",
            cost: new Decimal(1e68),
            unlocked(){return hasUpgrade("n",11)},
        },
        13:{
            title:"氮-14",
            description:"优化 氢气分子 的公式。",
            cost: new Decimal(1.33e68),
            unlocked(){return hasUpgrade("n",12)},
        },
        14:{
            title:"氮-15",
            description:"优化 氢负离子 的公式，并解锁氧。",
            cost: new Decimal(6.8e68),
            unlocked(){return hasUpgrade("n",13)},
        },
        21: {
            title:"氮气",
            description:"自动获取超越时的 100% 超越水晶 /s，且超越水晶加成硼烷产能。",
            cost: new Decimal("1e3003"),
            effect(){
                let effect = player.b.transcendCrystals.add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return totalAmmoniaTier() >= 1},
        },
        22: {
            title:"硝酸",
            description:"电子和光子加成碳。",
            cost: new Decimal("1e3008"),
            effect(){
                let effect = player.p.electrons.pow(player.p.photons).add(1).log2().add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return totalAmmoniaTier() >= 2},
        },
        23: {
            title:"亚硝酸",
            description:"自动生产前六种硼烷，并更进一步这些硼烷的公式。",
            cost: new Decimal("1e3016"),
            unlocked(){return totalAmmoniaTier() >= 3},
        },
        24: {
            title:"次硝酸",
            description:"氮加成熵。",
            cost: new Decimal("1e3041"),
            effect(){
                let effect = player.n.points.add(1).log2().add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return totalAmmoniaTier() >= 4},
        },
        31: {
            title:"叠氮酸",
            description:"硼加成熵。",
            cost: new Decimal("1e3195"),
            effect(){
                let effect = player.b.points.add(1).pow(1.1).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return totalAmmoniaTier() >= 5},
        },
        32: {
            title:"氰酸",
            description:"自动获取重置时的 100% 氮 /s。",
            cost: new Decimal("1e3225"),
            unlocked(){return totalAmmoniaTier() >= 6},
        },
        33: {
            title:"异氰酸",
            description:"超越水晶加成氮。",
            cost: new Decimal("1e3230"),
            effect(){
                let exp = fluorineNitrogenCompleted() ? 2 : 1.1;
                let effect = player.b.transcendCrystals.add(1).pow(exp).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return totalAmmoniaTier() >= 7},
        },
        34: {
            title:"雷酸",
            description:"转生宝石加成氮。",
            cost: new Decimal("1e3230"),
            effect(){
                let exp = fluorineNitrogenCompleted() ? 2 : 1.5;
                let effect = player.be.prestiGems.add(1).pow(exp).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return totalAmmoniaTier() >= 8},
        },
        41: {
            title:"三聚氰胺",
            description:"熵加成氮。",
            cost: new Decimal("1e3500"),
            effect(){
                let exp = fluorineNitrogenCompleted() ? 2 : 1.1;
                let effect = player.c.entropy.add(1).pow(exp).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return totalAmmoniaTier() >= 9},
        },
        42: {
            title:"联氨",
            description:"氮加成自身。",
            cost: new Decimal("1e3555"),
            effect(){
                let exp = fluorineNitrogenCompleted() ? 2 : 1.1;
                let effect = player.n.points.add(1).log2().add(1).pow(exp).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return totalAmmoniaTier() >= 10},
        },
        43: {
            title:"羟胺",
            description:"氧加成氮。",
            cost: new Decimal("1e3615"),
            effect(){
                let exp = fluorineOxygenCompleted() ? 2 : 1;
                let effect = player.o.points.add(1).pow(exp).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return totalAmmoniaTier() >= 11},
        },
        44: {
            title:"氨气",
            description:"氟加成氮。",
            cost: new Decimal("1e3725"),
            effect(){
                let exp = fluorineFluorineCompleted() ? 2 : 1;
                let effect = player.f.points.add(1).pow(exp).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return totalAmmoniaTier() >= 12},
        },
    },
    clickables: {
        11: {
            title: "合成氨",
            display() {
                let targetTier = totalAmmoniaTier() + 1;
                let req = layers.n.ammoniaRequirement(targetTier);
                if (!req) return "合成氨已全部完成！";
                let allDone = player.n.hydrogenInjected
                    && player.n.nitrogenInjected
                    && player.n.temperatureProvided
                    && player.n.pressureProvided;
                if (allDone) {
                    let progress = Math.floor((player.n.ammoniaHoldTime || 0) * 100);
                    return "长按 1 秒以合成第 " + targetTier + " 层氨！<br>当前进度：<span style='color:#FFFFFF;text-shadow:0 0 10px'>" + progress + "%</span>";
                }
                return "请先提供四种原料，以准备第 " + targetTier + " 层合成氨。";
            },
            unlocked() { return true; },
            canClick() {
                return layers.n.ammoniaRequirement(totalAmmoniaTier() + 1) !== null;
            },
            onClick() {
                if (!layers.n.ammoniaRequirement(totalAmmoniaTier() + 1)) return;
                player.n.ammoniaHoldTime = 0;
            },
            onHold() {
                let targetTier = totalAmmoniaTier() + 1;
                if (!layers.n.ammoniaRequirement(targetTier)) return;
                let allDone = player.n.hydrogenInjected
                    && player.n.nitrogenInjected
                    && player.n.temperatureProvided
                    && player.n.pressureProvided;
                if (!allDone) return;
                player.n.ammoniaHoldTime = (player.n.ammoniaHoldTime || 0) + 0.05;
                if (player.n.ammoniaHoldTime >= 1) {
                    player.n.ammoniaTier += 1;
                    player.n.ammoniaHoldTime = 0;
                    player.n.hydrogenInjected = false;
                    player.n.nitrogenInjected = false;
                    player.n.temperatureProvided = false;
                    player.n.pressureProvided = false;
                }
            },
            style() {
                const allDone = !layers.n.ammoniaRequirement(totalAmmoniaTier() + 1);

                if (allDone) {
                    return {
                        width: "800px",
                        'background-color': "#77bf5f",
                        'box-shadow': '0 0 10px #5fbf4f, inset 0 1px 2px rgba(255,255,255,0.3)',
                        'cursor': 'default',
                        'opacity': '1',
                        'filter': 'none',
                    };
                }
                return { width: "800px" };
            },
        },
        21: {
            title: "注入氢气",
            display() {
                if (player.n.hydrogenInjected) return "氢气已注入 ✓";
                let req = layers.n.ammoniaRequirement(totalAmmoniaTier() + 1);
                if (!req) return "无需注入";
                return "需要 <span style='color:#773366;text-shadow:0 0 10px'>" + req.h + "</span> 氢";
            },
            unlocked() { return player.n.unlocked; },
            canClick() {
                if (player.n.hydrogenInjected) return false;
                let req = layers.n.ammoniaRequirement(totalAmmoniaTier() + 1);
                if (!req) return false;
                return player.h.points.gte(req.h);
            },
            onClick() {
                if (player.n.hydrogenInjected) return;               // ← 新增守卫
                let req = layers.n.ammoniaRequirement(totalAmmoniaTier() + 1);
                if (!req) return;
                if (player.h.points.lt(req.h)) return;               // ← 新增余额校验
                player.n.hydrogenInjected = true;
                player.h.points = player.h.points.sub(req.h).max(0);
            },
            style() { return { 'background-color': this.canClick()?"#FF66DD":"#BF8F8F"} }
        },
        22: {
            title: "注入氮气",
            display() {
                if (player.n.nitrogenInjected) return "氮气已注入 ✓";
                let req = layers.n.ammoniaRequirement(totalAmmoniaTier() + 1);
                if (!req) return "无需注入";
                return "需要 <span style='color:#FFFFFF;text-shadow:0 0 10px'>" + req.n + "</span> 氮";
            },
            unlocked() { return player.n.unlocked; },
            canClick() {
                if (player.n.nitrogenInjected) return false;
                let req = layers.n.ammoniaRequirement(totalAmmoniaTier() + 1);
                if (!req) return false;
                return player.n.points.gte(req.n);
            },
            onClick() {
                if (player.n.nitrogenInjected) return;               // ← 新增守卫
                let req = layers.n.ammoniaRequirement(totalAmmoniaTier() + 1);
                if (!req) return;
                if (player.n.points.lt(req.n)) return;               // ← 新增余额校验
                player.n.nitrogenInjected = true;
                player.n.points = player.n.points.sub(req.n).max(0);
            },
        },
        23: {
            title: "提供温度",
            display() {
                if (player.n.temperatureProvided) return "温度已提供 ✓";
                let req = layers.n.ammoniaRequirement(totalAmmoniaTier() + 1);
                if (!req) return "无需提供";
                return "需要 <span style='color:#333333;text-shadow:0 0 10px'>" + req.c + "</span> 碳";
            },
            unlocked() { return player.n.unlocked; },
            canClick() {
                if (player.n.temperatureProvided) return false;
                let req = layers.n.ammoniaRequirement(totalAmmoniaTier() + 1);
                if (!req) return false;
                return player.c.points.gte(req.c);
            },
            onClick() {
                if (player.n.temperatureProvided) return;            // ← 新增守卫
                let req = layers.n.ammoniaRequirement(totalAmmoniaTier() + 1);
                if (!req) return;
                if (player.c.points.lt(req.c)) return;               // ← 新增余额校验
                player.n.temperatureProvided = true;
                player.c.points = player.c.points.sub(req.c).max(0);
            },
            style() { return { 'background-color': this.canClick()?"#555555":"#BF8F8F"} }
        },
        24: {
            title: "提供气压",
            display() {
                if (player.n.pressureProvided) return "气压已提供 ✓";
                let req = layers.n.ammoniaRequirement(totalAmmoniaTier() + 1);
                if (!req) return "无需提供";
                return "需要 <span style='color:#556677;text-shadow:0 0 10px'>" + req.o + "</span> 氧";
            },
            unlocked() { return player.n.unlocked; },
            canClick() {
                if (player.n.pressureProvided) return false;
                let req = layers.n.ammoniaRequirement(totalAmmoniaTier() + 1);
                if (!req) return false;
                if (!player.o || !player.o.points) return false;
                return player.o.points.gte(req.o);
            },
            onClick() {
                if (player.n.pressureProvided) return;               // ← 新增守卫
                let req = layers.n.ammoniaRequirement(totalAmmoniaTier() + 1);
                if (!req) return;
                if (!player.o || !player.o.points) return;
                if (player.o.points.lt(req.o)) return;               // ← 新增余额校验
                player.n.pressureProvided = true;
                player.o.points = player.o.points.sub(req.o).max(0);
            },
            style() { return { 'background-color': this.canClick()?"#BBDDFF":"#BF8F8F"} }
        },
    },
    ammoniaRequirement(tier) {
        const table = {
            1: { h: "1e21700", n: "1e3000", c: "1e2800", o: "30000" },
            2: { h: "1e21950", n: "1e3005", c: "1e2825", o: "35000" },
            3: { h: "1e22050", n: "1e3010", c: "1e2880", o: "40000" }, 
            4: { h: "1e22375", n: "1e3040", c: "1e3010", o: "45000" }, 
            5: { h: "1e24775", n: "1e3190", c: "1e3320", o: "50000" }, 
            6: { h: "1e25200", n: "1e3215", c: "1e3370", o: "55000" }, 
            7: { h: "1e26850", n: "1e3230", c: "1e3645", o: "60000" }, 
            8: { h: "1e27850", n: "1e3230", c: "1e3850", o: "685000" }, 
            9: { h: "1e31200", n: "1e3480", c: "1e5200", o: "2000000" }, 
            10: { h: "1e31500", n: "1e3550", c: "1e5275", o: "4000000" }, 
            11: { h: "1e31600", n: "1e3600", c: "1e5280", o: "6000000" }, 
            12: { h: "1e32100", n: "1e3690", c: "1e5380", o: "8e14" }, 
        };
        return table[tier] || null;
    },
    update(diff){
        if (hasUpgrade("n", 21)) {
            let gain = player.b.boraneGainFloorN;
            if (hasMilestone('n', 2)) gain = gain.mul(player.be.prestiGems);
            gain = gain.add(1).log2().add(1).floor();
            if (player.c.inExtract) gain = gain.pow(0.666);
            if (gain.lt(1)) gain = zero;
            if (gain.gt(0)) {
                player.b.transcendCrystals = player.b.transcendCrystals.add(gain.mul(diff));
            }
        }
        if (hasUpgrade("n", 23) && player.b) {
            if (!Array.isArray(player.b.gainBorane) || player.b.gainBorane.length < 6) {
                player.b.gainBorane = [1, 2, 3, 4, 5, 6];
            }
        }
    },
    tabFormat: {
        "主页": {
            content: [
                "main-display",
                "prestige-button",
                ["display-text",
                    function(){ return "你有 <span style='color:#DDDD33;text-shadow:0 0 10px'>"+format(player.li.currentElectricity)+"</span> 电能"; }
                ],
                "milestones",
                ["upgrades",[1]]
            ],
            unlocked(){ return true; }
        },
        "合成氨": {
            content: [
                "main-display",
                "prestige-button",
                ["display-text",
                    function(){ return "你有 <span style='color:#DDDD33;text-shadow:0 0 10px'>"+format(player.li.currentElectricity)+"</span> 电能"; }
                ],
                ["clickables", [1,2]],
                ["upgrades",[2,3,4]]
            ],
            unlocked(){ return hasMilestone("c",14); }
        },
        "合成氨效果": {
            content: [
                "main-display",
                "prestige-button",
                ["display-text",
                    function(){ return "你有 <span style='color:#DDDD33;text-shadow:0 0 10px'>"+format(player.li.currentElectricity)+"</span> 电能"; }
                ],
                ["display-text",
                    function(){
                        let tier = totalAmmoniaTier();
                        if (tier <= 0) return "尚未完成任何合成氨阶层。";
                        let freeTier = freeAmmoniaTier();
                        let tierStr = freeTier > 0
                            ? tier + "（" + player.n.ammoniaTier + " + " + freeTier + " 免费）"
                            : tier;
                        let html = "<h3>合成氨阶层 " + tierStr + "：</h3><br>";
                        let eff1 = Math.min(tier, 12);
                        html += "加成氮升级数量 <span style='color:#FFFFFF;text-shadow:0 0 10px'>" + formatWhole(eff1) + "</span> 个";
                        if (tier > 12) html += " <span style='color:#FF7F7F'>（硬上限）</span>";
                        html += "<br>";
                        html += "加成铍指数 <span style='color:#55CC77;text-shadow:0 0 10px'>" + formatWhole(tier) + "</span><br>";
                        if (tier >= 2) html += "加成碳 <span style='color:#555555;text-shadow:0 0 10px'>" + formatWhole(n(tier + 1).pow(64).add(1)) + "</span> 倍<br>";
                        if (tier >= 3) html += "解锁氨硼烷<br>";
                        if (tier >= 4) html += "解锁新层级<br>";
                        if (tier >= 5) {
                            let eff6Raw = tier - 4;
                            let eff6 = Math.min(eff6Raw, 8);
                            html += "解锁氟化挑战 <span style='color:#7FFF3F;text-shadow:0 0 10px'>" + formatWhole(eff6) + "</span> 个";
                            if (eff6Raw > 8) html += " <span style='color:#FF7F7F'>（硬上限）</span>";
                            html += "<br>";
                        }
                        if (tier >= 6) html += "加成氧 <span style='color:#BBDDFF;text-shadow:0 0 10px'>" + format(n(tier + 1).log2().add(1)) + "</span> 倍<br>";
                        if (tier >= 7) html += "加成氮 <span style='color:#FFFFFF;text-shadow:0 0 10px'>" + format(n(tier + 1).pow(2).add(1)) + "</span> 倍<br>";
                        if (tier >= 8) html += "加成氟 <span style='color:#7FFF3F;text-shadow:0 0 10px'>" + format(n(tier + 1).ln().add(1)) + "</span> 倍<br>";
                        if (tier >= 9) html += "加成光子 <span style='color:#FFFF7F;text-shadow:0 0 10px'>" + format(n(tier + 1).log10().add(1).floor()) + "</span> 倍<br>";
                        if (tier >= 10) html += "加成氢 <span style='color:#FF66DD;text-shadow:0 0 10px'>" + format(n(tier + 1).pow(4).add(1)) + "</span> 倍<br>";
                        if (tier >= 11) html += "加成铍 <span style='color:#55CC77;text-shadow:0 0 10px'>" + format(n(tier + 1).pow(3).add(1)) + "</span> 倍<br>";
                        if (tier >= 12) html += "加成中微子 <span style='color:#FFFFFF;text-shadow:0 0 10px'>" + format(n(tier + 1).pow(5).add(1)) + "</span> 倍<br>";
                        if (tier >= 19) html += "降低氖价格 / <span style='color:#FF6600;text-shadow:0 0 10px'>" + format(n(tier + 1).mul(2).add(1)) + "</span> <br>";
                        return html;
                    }
                ],
            ],
            unlocked(){ return totalAmmoniaTier() > 0; }
        }
    },    
    style: {
        background: "radial-gradient( #000000, #2F2F2F, #000000)",
        minHeight: "100vh"
    },
    componentStyles: {
        upgrade: { color: "#FFFFFF" },
        clickable: { color: "#FFFFFF" },
        "prestige-button": { color: "#FFFFFF" },
    }
})
addLayer("o", {
    name: "o",
    symbol: "O",
    position: 2, 
    startData() { return {
        unlocked: false,
        points: zero,
        balloon: zero,
        balloonMax: zero,
    }},
    branches: ["be"],
    color: "#BBDDFF",
    requires: new Decimal(2.5e9),
    resource: "氧",
    baseResource: "转生宝石",
    baseAmount() {return player.be.prestiGems},
    type: "normal", 
    exponent: 0.5,
    marked(){ return fluorineOxygenCompleted()
        ? { symbol: "F", color: "#7FFF3F" }
        : false; },
    gainMult() {
        let mult = one
        if (totalAmmoniaTier() >= 6) mult = mult.mul(n(totalAmmoniaTier() + 1).log2().add(1));
        if (fluorineOxygenCompleted()) mult = mult.mul(10);
        if(hasUpgrade('f', 23)) mult = mult.mul(upgradeEffect('f', 23));
        if(hasAchievement('a', 53)) mult = mult.mul(achievementEffect('a', 53));
        return mult
    },
    gainExp() {
        let exp = one
        return exp
    },
    row: 3,
    layerShown(){return player.o.unlocked||hasUpgrade("n",14)},
    resetsNothing(){
        return hasMilestone("n",4)
    },
    passiveGeneration() {
        let a = zero
        if (fluorineOxygenCompleted()) a = one
        return a
    },
    hotkeys: [ 
        {key: "o", description: "O: 进行一次氧重置", onPress(){if(canReset(this.layer)) doReset(this.layer)}},
    ],
    upgrades:{
        11:{
            title:"氧-16",
            description:"加成 温度点效果|天吴。",
            cost: new Decimal(100),
            unlocked(){return hasMilestone("n",9)},
        },
        12:{
            title:"氧-17",
            description:"加成 温度点效果|玄冥。",
            cost: new Decimal(200),
            unlocked(){return hasUpgrade("o",11)},
        },
        13:{
            title:"氧-18",
            description:"加成 温度点效果|强良。",
            cost: new Decimal(300),
            unlocked(){return hasUpgrade("o",12)},
        },
        14:{
            title:"大氧化事件",
            description:"加成 温度点效果|翕兹，并解锁新的光子升级。",
            cost: new Decimal(400),
            unlocked(){return hasUpgrade("o",13)},
        },
        21:{
            title:"氧化-氢",
            description:"优化 氢原子 的公式。",
            cost: new Decimal(500),
            unlocked(){return hasMilestone("c",12)},
        },
        22:{
            title:"过氧化-氢",
            description:"解锁氧气球。",
            cost: new Decimal(600),
            unlocked(){return hasUpgrade("o",21)},
        },
        23:{
            title:"氧化-锂",
            description:"优化 研究-31 的公式。",
            cost: new Decimal(1100),
            unlocked(){return hasUpgrade("o",22)},
        },
        24:{
            title:"氧化-铍",
            description:"转生宝石加成氢能，铍，硼烷产能，碳。",
            cost: new Decimal(1800),
            effect(){
                let exp = fluorineOxygenCompleted() ? 1.5 : 0.9;
                let effect = player.be.prestiGems.add(1).pow(exp).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return hasUpgrade("o",22)},
        },
        31:{
            title:"氧化-硼",
            description:"放射性降低硼价格。",
            cost: new Decimal(5000),
            effect(){
                let effect = pala(player.p.radiation,player.p.radiation.add(1).log10().add(1).log10().add(1).log10().add(1).floor())
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            unlocked(){return hasMilestone("c",13)},
        },
        32:{
            title:"氧化-碳",
            description:"氦和锂加成碳，并让 粒子加速器|相织 也能加成 粒子加速器|原初。",
            cost: new Decimal(10000),
            effect(){
                let effect = player.he.points.mul(player.li.points).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return hasUpgrade("o",31)},
        },
        33:{
            title:"氧化-氮",
            description:"氮降低氦，锂，硼的价格。",
            cost: new Decimal(15000),
            effect(){
                let effect = player.n.points.add(1).pow(0.9).add(1)
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            unlocked(){return hasUpgrade("o",32)},
        },
        34:{
            title:"氧气",
            description:"净化 也同样降低氦和锂的价格。",
            cost: new Decimal(25000),
            unlocked(){return hasUpgrade("o",33)},
        },
    },
    nextOxygenBalloonNeed() {
        let m = balloonGainMult();
        return Decimal.exp(player.o.balloon.div(m).floor()).sub(1).max(0);
    },
    oxygenBalloonGain() {
        return player.o.points.add(1).ln().add(1).floor().mul(balloonGainMult());
    },
    oxygenBalloonEffect() {
        let eff = player.o.balloon.add(1)
        if(fluorineOxygenCompleted()) eff = eff.add(1).pow(2).add(1)
        return eff;
    },
    tabFormat: {
        "主页": {
            content: [
                "main-display",
                "prestige-button",
                ["display-text",
                    function(){ return "你有 <span style='color:#3FFFFF;text-shadow:0 0 10px'>"+format(player.be.prestiGems)+"</span> 转生宝石"; }
                ],
                "milestones",
                "upgrades"
            ],
            unlocked(){ return true; }
        }
    },    
    style: {
        background: "radial-gradient( #000000, #1F1F2F, #000000)",
        minHeight: "100vh"
    },
})
addLayer("f", {
    name: "f",
    symbol: "F",
    position: 0, 
    startData() { return {
        unlocked: false,
        points: zero,
        balloon: zero,
        balloonMax: zero,
    }},
    branches: ["c"],
    color: "#7FFF3F",
    requires: new Decimal(1e24),
    resource: "氟",
    baseResource: "熵",
    baseAmount() {return player.c.entropy},
    type: "normal", 
    exponent: 0.5,
    marked(){ return fluorineFluorineCompleted()
        ? { symbol: "F", color: "#7FFF3F" }
        : false; },
    gainMult() {
        let mult = one
        if (totalAmmoniaTier() >= 8) mult = mult.mul(n(totalAmmoniaTier() + 1).ln().add(1));
        if (fluorineFluorineCompleted()) mult = mult.mul(10);
        if (hasUpgrade("f",24)) mult = mult.mul(upgradeEffect("f",24));
        if(hasAchievement('a', 62)) mult = mult.mul(achievementEffect('a', 62));
        return mult
    },
    gainExp() {
        let exp = one
        return exp
    },
    row: 3,
    layerShown(){return player.f.unlocked||totalAmmoniaTier() >= 4},
    resetsNothing(){
        return hasMilestone("n",4)
    },
    passiveGeneration() {
        let a = zero
        if (fluorineFluorineCompleted()) a = one
        return a
    },
    hotkeys: [ 
        {key: "f", description: "F: 进行一次氟重置", onPress(){if(canReset(this.layer)) doReset(this.layer)}},
    ],
    upgrades:{
        11:{
            title:"氢氟酸",
            description:"氟加成氢。",
            cost: new Decimal(10000),
            effect(){
                let effect = player.f.points.add(1).pow(2).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return fluorineHydrogenCompleted()},
        },
        12:{
            title:"氟化锂",
            description:"氟降低锂价格。",
            cost: new Decimal(20000),
            effect(){
                let effect = player.f.points.add(1).pow(5).add(1)
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            unlocked(){return fluorineLithiumCompleted()},
        },
        13:{
            title:"氟化铍",
            description:"氟加成铍。",
            cost: new Decimal(30000),
            effect(){
                let effect = player.f.points.add(1).pow(1.5).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return fluorineBerylliumCompleted()},
        },
        14:{
            title:"三氟化硼",
            description:"氟降低硼价格。",
            cost: new Decimal(40000),
            effect(){
                let effect = player.f.points.add(1).pow(3).add(1)
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            unlocked(){return fluorineBoronCompleted()},
        },
        21:{
            title:"四氟化碳",
            description:"氟加成碳。",
            cost: new Decimal(50000),
            effect(){
                let effect = player.f.points.add(1).pow(1.4).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return fluorineCarbonCompleted()},
        },
        22:{
            title:"三氟化氮",
            description:"氟加成氮。",
            cost: new Decimal(70000),
            effect(){
                let effect = player.f.points.add(1).pow(1.3).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return fluorineNitrogenCompleted()},
        },
        23:{
            title:"二氟化氧",
            description:"氟加成氧。",
            cost: new Decimal(100000),
            effect(){
                let effect = player.f.points.add(1).pow(1.2).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return fluorineOxygenCompleted()},
        },
        24:{
            title:"氟气",
            description:"氟加成自身。",
            cost: new Decimal(180000),
            effect(){
                let effect = player.f.points.add(1).pow(0.1).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return fluorineHeliumCompleted()},
        },
        31:{
            title:"二氟甲烷",
            description:"氟加成温度点。",
            cost: new Decimal(1e10),
            effect(){
                let effect = player.f.points.add(1).pow(1.1).add(1)
                return effect
            },
            effectDisplay(){return "x"+format(this.effect())},
            unlocked(){return fluorineHeliumCompleted()},
        },
        32:{
            title:"三氟甲烷",
            description:"氟降低氦价格。",
            cost: new Decimal(2e10),
            effect(){
                let effect = player.f.points.add(1).pow(10).add(1)
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            unlocked(){return fluorineHeliumCompleted()},
        },
        33:{
            title:"四氟化二氮",
            description:"氟降低氖价格。",
            cost: new Decimal(3e10),
            effect(){
                let effect = player.f.points.add(1).pow(2.5).add(1)
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            unlocked(){return fluorineHeliumCompleted()},
        },
        34:{
            title:"二氟化二氧",
            description:"电子降低氖价格。",
            cost: new Decimal(4e10),
            effect(){
                let effect = player.p.electrons.add(1).pow(2).add(1)
                return effect
            },
            effectDisplay(){return "/"+format(this.effect())},
            unlocked(){return fluorineHeliumCompleted()},
        },
    },
    challenges: {
        11: {
            name: "氟化-氢",
            challengeDescription: "重置你的中微子，氢和氢能，并禁用前五种气球。",
            goal: new Decimal("1e28000"),
            goalDescription: "1e28000 中微子。",
            rewardDescription: "见氟化奖励。",
            canComplete() {
                return player.p.points.gte("1e28000");
            },
            onEnter() {
                player.points = zero;
                player.h.points = zero;
                player.h.power  = zero;
                player.h.upTime = zero;
                player.he.upTime = zero;
                const balloonLayers = ['h', 'he', 'n', 'o', 'f'];
                for (const L of balloonLayers) {
                    if (player[L]) {
                        player[L].balloon    = zero;
                        player[L].balloonMax = zero;
                    }
                }
            },
            onComplete() {
                doPopup("challenge", "氟化-氢 挑战完成！", "挑战完成", 3, "#7FFF3F");
            },
            unlocked() {
                return totalAmmoniaTier() >= 5;
            }
        },
        12: {
            name: "氟化-锂",
            challengeDescription: "在氟化-氢的基础上，重置你的氦，温度点，锂和研究点，并禁用所有的锂效果。",
            goal: new Decimal("1e18960"),
            goalDescription: "1e18960 中微子。",
            rewardDescription: "见氟化奖励。",
            canComplete() {
                return player.points.gte("1e18960");
            },
            onEnter() {
                player.points = zero;
                player.h.points = zero;
                player.h.power  = zero;
                player.h.upTime = zero;
                player.he.upTime = zero;
                const balloonLayers = ['h', 'he', 'n', 'o', 'f'];
                for (const L of balloonLayers) {
                    if (player[L]) {
                        player[L].balloon    = zero;
                        player[L].balloonMax = zero;
                    }
                }
                player.he.points           = zero;
                player.he.temPoint         = zero;
                player.he.temPointUpTime   = zero;
                player.li.points             = zero;
                player.li.currentElectricity = zero;
                player.li.researchPoint      = zero;
                player.li.buyables           = getStartBuyables('li');
            },
            onComplete() {
                doPopup("challenge", "氟化-锂 挑战完成！", "挑战完成", 3, "#7FFF3F");
            },
            unlocked() {
                return totalAmmoniaTier() >= 6 && fluorineHydrogenCompleted();
            }
        },
        13: {
            name: "氟化-铍",
            challengeDescription: "在氟化-锂的基础上，重置你的铍和电子，并禁用转生宝石。",
            goal: new Decimal("1e20720"),
            goalDescription: "1e20720 中微子。",
            rewardDescription: "见氟化奖励。",
            canComplete() {
                return player.points.gte("1e20720");
            },
            onEnter() {
                player.points = zero;
                player.h.points = zero;
                player.h.power  = zero;
                player.h.upTime = zero;
                player.he.upTime = zero;
                const balloonLayers = ['h', 'he', 'n', 'o', 'f'];
                for (const L of balloonLayers) {
                    if (player[L]) {
                        player[L].balloon    = zero;
                        player[L].balloonMax = zero;
                    }
                }
                player.he.points           = zero;
                player.he.temPoint         = zero;
                player.he.temPointUpTime   = zero;
                player.li.points             = zero;
                player.li.currentElectricity = zero;
                player.li.researchPoint      = zero;
                player.li.buyables           = getStartBuyables('li');
                player.be.points = zero;
                player.be.prestiGems = zero;
                player.p.electrons = zero;
            },
            onComplete() {
                doPopup("challenge", "氟化-铍 挑战完成！", "挑战完成", 3, "#7FFF3F");
            },
            unlocked() {
                return totalAmmoniaTier() >= 7 && fluorineLithiumCompleted();
            }
        },
        21: {
            name: "氟化-硼",
            challengeDescription: "在氟化-铍的基础上，重置你的硼，硼烷和超越水晶，并禁用硼烷产能。",
            goal: new Decimal("1e1995"),
            goalDescription: "1e1995 中微子。",
            rewardDescription: "见氟化奖励。",
            canComplete() {
                return player.points.gte("1e1995");
            },
            onEnter() {
                player.points = zero;
                player.h.points = zero;
                player.h.power  = zero;
                player.h.upTime = zero;
                player.he.upTime = zero;
            const balloonLayers = ['h', 'he', 'n', 'o', 'f'];
                for (const L of balloonLayers) {
                    if (player[L]) {
                        player[L].balloon    = zero;
                        player[L].balloonMax = zero;
                    }
                }
                player.he.points           = zero;
                player.he.temPoint         = zero;
                player.he.temPointUpTime   = zero;
                player.li.points             = zero;
                player.li.currentElectricity = zero;
                player.li.researchPoint      = zero;
                player.li.buyables           = getStartBuyables('li');
                player.be.points = zero;
                player.be.prestiGems = zero;
                player.p.electrons = zero;
                player.b.points = zero;
                player.b.inBorane = false;
                player.b.borane1 = zero;
                player.b.borane2 = zero;
                player.b.borane3 = zero;
                player.b.borane4 = zero;
                player.b.borane5 = zero;
                player.b.borane6 = zero;
                player.b.gainBorane = [];
                player.b.boraneGainFloorN = zero;
                player.b.transcendCrystals = zero;
            },
            onComplete() {
                doPopup("challenge", "氟化-硼 挑战完成！", "挑战完成", 3, "#7FFF3F");
            },
            unlocked() {
                return totalAmmoniaTier() >= 8 && fluorineBerylliumCompleted();
            }
        },
        22: {
            name: "氟化-碳",
            challengeDescription: "在氟化-硼的基础上，重置你的碳，并禁用熵。",
            goal: new Decimal("1e1970"),
            goalDescription: "1e1970 中微子。",
            rewardDescription: "见氟化奖励。",
            canComplete() {
                return player.points.gte("1e1970");
            },
            onEnter() {
                player.points = zero;
                player.h.points = zero;
                player.h.power  = zero;
                player.h.upTime = zero;
                player.he.upTime = zero;
            const balloonLayers = ['h', 'he', 'n', 'o', 'f'];
                for (const L of balloonLayers) {
                    if (player[L]) {
                        player[L].balloon    = zero;
                        player[L].balloonMax = zero;
                    }
                }
                player.he.points           = zero;
                player.he.temPoint         = zero;
                player.he.temPointUpTime   = zero;
                player.li.points             = zero;
                player.li.currentElectricity = zero;
                player.li.researchPoint      = zero;
                player.li.buyables           = getStartBuyables('li');
                player.be.points = zero;
                player.be.prestiGems = zero;
                player.p.electrons = zero;
                player.b.points = zero;
                player.b.inBorane = false;
                player.b.borane1 = zero;
                player.b.borane2 = zero;
                player.b.borane3 = zero;
                player.b.borane4 = zero;
                player.b.borane5 = zero;
                player.b.borane6 = zero;
                player.b.gainBorane = [];
                player.b.boraneGainFloorN = zero;
                player.b.transcendCrystals = zero;
                player.c.points = zero;
                player.c.entropy = zero;
                player.c.buyables = getStartBuyables('c');
            },
            onComplete() {
                doPopup("challenge", "氟化-碳 挑战完成！", "挑战完成", 3, "#7FFF3F");
            },
            unlocked() {
                return totalAmmoniaTier() >= 9 && fluorineBoronCompleted();
            }
        },
        23: {
            name: "氟化-氮",
            challengeDescription: "在氟化-碳的基础上，重置你的氮。",
            goal: new Decimal("1e1971"),
            goalDescription: "1e1971 中微子。",
            rewardDescription: "见氟化奖励。",
            canComplete() {
                return player.points.gte("1e1971");
            },
            onEnter() {
                player.points = zero;
                player.h.points = zero;
                player.h.power  = zero;
                player.h.upTime = zero;
                player.he.upTime = zero;
            const balloonLayers = ['h', 'he', 'n', 'o', 'f'];
                for (const L of balloonLayers) {
                    if (player[L]) {
                        player[L].balloon    = zero;
                        player[L].balloonMax = zero;
                    }
                }
                player.he.points           = zero;
                player.he.temPoint         = zero;
                player.he.temPointUpTime   = zero;
                player.li.points             = zero;
                player.li.currentElectricity = zero;
                player.li.researchPoint      = zero;
                player.li.buyables           = getStartBuyables('li');
                player.be.points = zero;
                player.be.prestiGems = zero;
                player.p.electrons = zero;
                player.b.points = zero;
                player.b.inBorane = false;
                player.b.borane1 = zero;
                player.b.borane2 = zero;
                player.b.borane3 = zero;
                player.b.borane4 = zero;
                player.b.borane5 = zero;
                player.b.borane6 = zero;
                player.b.gainBorane = [];
                player.b.boraneGainFloorN = zero;
                player.b.transcendCrystals = zero;
                player.c.points = zero;
                player.c.entropy = zero;
                player.c.buyables = getStartBuyables('c');
                player.n.points = zero;
            },
            onComplete() {
                doPopup("challenge", "氟化-氮 挑战完成！", "挑战完成", 3, "#7FFF3F");
            },
            unlocked() {
                return totalAmmoniaTier() >= 10 && fluorineCarbonCompleted();
            }
        },
        31: {
            name: "氟化-氧",
            challengeDescription: "在氟化-氮的基础上，重置你的氧。",
            goal: new Decimal("1e1972"),
            goalDescription: "1e1972 中微子。",
            rewardDescription: "见氟化奖励。",
            canComplete() {
                return player.points.gte("1e1972");
            },
            onEnter() {
                player.points = zero;
                player.h.points = zero;
                player.h.power  = zero;
                player.h.upTime = zero;
                player.he.upTime = zero;
            const balloonLayers = ['h', 'he', 'n', 'o', 'f'];
                for (const L of balloonLayers) {
                    if (player[L]) {
                        player[L].balloon    = zero;
                        player[L].balloonMax = zero;
                    }
                }
                player.he.points           = zero;
                player.he.temPoint         = zero;
                player.he.temPointUpTime   = zero;
                player.li.points             = zero;
                player.li.currentElectricity = zero;
                player.li.researchPoint      = zero;
                player.li.buyables           = getStartBuyables('li');
                player.be.points = zero;
                player.be.prestiGems = zero;
                player.p.electrons = zero;
                player.b.points = zero;
                player.b.inBorane = false;
                player.b.borane1 = zero;
                player.b.borane2 = zero;
                player.b.borane3 = zero;
                player.b.borane4 = zero;
                player.b.borane5 = zero;
                player.b.borane6 = zero;
                player.b.gainBorane = [];
                player.b.boraneGainFloorN = zero;
                player.b.transcendCrystals = zero;
                player.c.points = zero;
                player.c.entropy = zero;
                player.c.buyables = getStartBuyables('c');
                player.n.points = zero;
                player.o.points = zero;
            },
            onComplete() {
                doPopup("challenge", "氟化-氧 挑战完成！", "挑战完成", 3, "#7FFF3F");
            },
            unlocked() {
                return totalAmmoniaTier() >= 11 && fluorineNitrogenCompleted();
            }
        },
        32: {
            name: "氟化-氟",
            challengeDescription: "在氟化-氧的基础上，重置你的氟。",
            goal: new Decimal("1e1988"),
            goalDescription: "1e1988 中微子。",
            rewardDescription: "见氟化奖励。",
            canComplete() {
                return player.points.gte("1e1988");
            },
            onEnter() {
                player.points = zero;
                player.h.points = zero;
                player.h.power  = zero;
                player.h.upTime = zero;
                player.he.upTime = zero;
            const balloonLayers = ['h', 'he', 'n', 'o', 'f'];
                for (const L of balloonLayers) {
                    if (player[L]) {
                        player[L].balloon    = zero;
                        player[L].balloonMax = zero;
                    }
                }
                player.he.points           = zero;
                player.he.temPoint         = zero;
                player.he.temPointUpTime   = zero;
                player.li.points             = zero;
                player.li.currentElectricity = zero;
                player.li.researchPoint      = zero;
                player.li.buyables           = getStartBuyables('li');
                player.be.points = zero;
                player.be.prestiGems = zero;
                player.p.electrons = zero;
                player.b.points = zero;
                player.b.inBorane = false;
                player.b.borane1 = zero;
                player.b.borane2 = zero;
                player.b.borane3 = zero;
                player.b.borane4 = zero;
                player.b.borane5 = zero;
                player.b.borane6 = zero;
                player.b.gainBorane = [];
                player.b.boraneGainFloorN = zero;
                player.b.transcendCrystals = zero;
                player.c.points = zero;
                player.c.entropy = zero;
                player.c.buyables = getStartBuyables('c');
                player.n.points = zero;
                player.o.points = zero;
                player.f.points = zero;
            },
            onComplete() {
                doPopup("challenge", "氟化-氟 挑战完成！", "挑战完成", 3, "#7FFF3F");
            },
            unlocked() {
                return totalAmmoniaTier() >= 12 && fluorineOxygenCompleted();
            }
        },
        33: {
            name: "氟化-氦",
            challengeDescription: "在氟化-氟的基础上，重置你的放射性。",
            goal: new Decimal("3.14e1971"),
            goalDescription: "3.14e1971 中微子。",
            rewardDescription: "见氟化奖励。",
            canComplete() {
                return player.points.gte("3.14e1971");
            },
            onEnter() {
                player.points = zero;
                player.h.points = zero;
                player.h.power  = zero;
                player.h.upTime = zero;
                player.he.upTime = zero;
            const balloonLayers = ['h', 'he', 'n', 'o', 'f'];
                for (const L of balloonLayers) {
                    if (player[L]) {
                        player[L].balloon    = zero;
                        player[L].balloonMax = zero;
                    }
                }
                player.he.points           = zero;
                player.he.temPoint         = zero;
                player.he.temPointUpTime   = zero;
                player.li.points             = zero;
                player.li.currentElectricity = zero;
                player.li.researchPoint      = zero;
                player.li.buyables           = getStartBuyables('li');
                player.be.points = zero;
                player.be.prestiGems = zero;
                player.p.electrons = zero;
                player.b.points = zero;
                player.b.inBorane = false;
                player.b.borane1 = zero;
                player.b.borane2 = zero;
                player.b.borane3 = zero;
                player.b.borane4 = zero;
                player.b.borane5 = zero;
                player.b.borane6 = zero;
                player.b.gainBorane = [];
                player.b.boraneGainFloorN = zero;
                player.b.transcendCrystals = zero;
                player.c.points = zero;
                player.c.entropy = zero;
                player.c.buyables = getStartBuyables('c');
                player.n.points = zero;
                player.o.points = zero;
                player.f.points = zero;
                player.p.radiation = zero;
            },
            onComplete() {
                doPopup("challenge", "氟化-氦 挑战完成！", "挑战完成", 3, "#7FFF3F");
            },
            unlocked() {
                return hasMilestone("ne",4) && fluorineFluorineCompleted();
            }
        },
    },
    tabFormat: {
        "主页": {
            content: [
                "main-display",
                "prestige-button",
                ["display-text",
                    function(){ return "你有 <span style='color:#555555;text-shadow:0 0 10px'>"+format(player.c.entropy)+"</span> 熵"; }
                ],
                "upgrades"
            ],
            unlocked(){ return true; }
        },
        "氟化挑战": {
            content: [
                "main-display",
                "prestige-button",
                ["display-text",
                    function(){ return "你有 <span style='color:#555555;text-shadow:0 0 10px'>"+format(player.c.entropy)+"</span> 熵"; }
                ],
                "challenges"
            ],
            unlocked(){ return totalAmmoniaTier() >= 5; }
        },
        "氟化效果": {
            content: [
                "main-display",
                "prestige-button",
                ["display-text",
                    function(){ return "你有 <span style='color:#555555;text-shadow:0 0 10px'>"+format(player.c.entropy)+"</span> 熵"; }
                ],
                ["display-text",
                    function(){
                        let html = "";
                        if (!fluorineHydrogenCompleted()) return "尚未完成任何氟化挑战。";
                        html += "<h3>氟化效果</h3><br>";

                        if (fluorineHydrogenCompleted()) {
                            html += "<b style='color:#7FFF3F;text-shadow:0 0 10px'>氟化-氢效果</b><br>";
                            html += "解锁新的氟升级。<br>";
                            html += "翻倍除氦气球以外的前五种气球数量。<br>";
                            html += "自动购买氮气球，氧气球，氟气球（不消耗对应资源）。<br>";
                        }

                        if (fluorineLithiumCompleted()) {
                            html += "<b style='color:#7FFF3F;text-shadow:0 0 10px'>氟化-锂效果</b><br>";
                            html += "解锁新的氟升级。<br>";
                            html += "加成所有锂效果 10 倍。<br>";
                            html += "解锁新的锂研究。<br>";
                        }

                        if (fluorineBerylliumCompleted()) {
                            html += "<b style='color:#7FFF3F;text-shadow:0 0 10px'>氟化-铍效果</b><br>";
                            html += "解锁新的氟升级。<br>";
                            html += "进一步优化转生的公式。<br>";
                            html += "加成铍指数 1。<br>";
                        }

                        if (fluorineBoronCompleted()) {
                            html += "<b style='color:#7FFF3F;text-shadow:0 0 10px'>氟化-硼效果</b><br>";
                            html += "解锁新的氟升级。<br>";
                            html += "超级优化前六种硼烷的公式。<br>";
                            html += "基于你的气球和^0.66686后的温度点在制取外自动获得硼烷产能。<br>";
                        }

                        if (fluorineCarbonCompleted()) {
                            html += "<b style='color:#7FFF3F;text-shadow:0 0 10px'>氟化-碳效果</b><br>";
                            html += "解锁新的氟升级。<br>";
                            html += "优化 新的开始 的公式。<br>";
                            html += "加成碳 10 倍。<br>";
                        }

                        if (fluorineNitrogenCompleted()) {
                            html += "<b style='color:#7FFF3F;text-shadow:0 0 10px'>氟化-氮效果</b><br>";
                            html += "解锁新的氟升级。<br>";
                            html += "优化异氰酸，雷酸，三聚氰胺和联氨的公式。<br>";
                            html += "加成氮 10 倍。<br>";
                        }

                        if (fluorineOxygenCompleted()) {
                            html += "<b style='color:#7FFF3F;text-shadow:0 0 10px'>氟化-氧效果</b><br>";
                            html += "解锁新的氟升级。<br>";
                            html += "优化氧气球，氧化-铍和羟胺的公式。<br>";
                            html += "加成氧 10 倍。<br>";
                            html += "自动获取重置时的 100% 氧/s。<br>";
                        }

                        if (fluorineFluorineCompleted()) {
                            html += "<b style='color:#7FFF3F;text-shadow:0 0 10px'>氟化-氟效果</b><br>";
                            html += "解锁新的氟升级。<br>";
                            html += "优化 氨气 的公式。<br>";
                            html += "氟加成中微子。<br>";
                            html += "加成氟 10 倍。<br>";
                            html += "自动获取重置时的 100% 氧/s。<br>";
                        }

                        if (fluorineHeliumCompleted()) {
                            html += "<b style='color:#7FFF3F;text-shadow:0 0 10px'>氟化-氦效果</b><br>";
                            html += "解锁新的氟升级。<br>";
                            html += "优化 温度点效果|翕兹 的公式。<br>";
                            html += "加成中微子，氢，铍和电子 10 倍。<br>";
                        }

                        return html;
                    }
                ],
            ],
            unlocked(){ return totalAmmoniaTier() >= 5; }
        },
    },    
    style: {
        background: "radial-gradient( #000000, #1F2F1F, #000000)",
        minHeight: "100vh"
    },
})
addLayer("ne", {
    name: "ne",
    symbol: "Ne",
    position: 3, 
    startData() { return {
        unlocked: false,
        points: zero,
        balloon: zero,
        balloonMax: zero,
        neonLightLevel: zero,
        confirmNeonRespec: false,
        confirmNeonTime: zero,
    }},
    branches: ["b"],
    color: "#FF6600",
    requires: new Decimal("1e1500"),
    resource: "氖",
    baseResource: "癸硼烷",
    baseAmount() {return player.b.borane1},
    type: "static", 
    exponent() {
        let exp = 4;
        if (hasAchievement('a', 61)) {
            exp -= 0.5;
        }
        return exp
    },
    gainMult() {
        let mult = one
        if(totalAmmoniaTier() >= 19) mult = mult.div(n(totalAmmoniaTier() + 1).mul(2).add(1))
        if(hasMilestone("c",15)) mult = mult.div(player.c.oil.add(1).pow(2).add(1))
        if(hasUpgrade("b",81)) mult = mult.div(upgradeEffect("b",81))
        if(hasUpgrade("b",82)) mult = mult.div(upgradeEffect("b",82))
        if(hasUpgrade("b",83)) mult = mult.div(upgradeEffect("b",83))
        if(hasUpgrade("b",84)) mult = mult.div(upgradeEffect("b",84))
        if(hasUpgrade("b",91)) mult = mult.div(upgradeEffect("b",91))
        if(hasUpgrade("b",92)) mult = mult.div(upgradeEffect("b",92))
        if(hasUpgrade("b",93)) mult = mult.div(upgradeEffect("b",93))
        if(hasUpgrade("b",94)) mult = mult.div(upgradeEffect("b",94))
        if(hasMilestone("he",17)) mult = mult.div(layers.he.temPointEffect12())
        if(hasMilestone("ne",2)) mult = mult.div(getBuyableAmount("ne", 22).add(1).pow(getBuyableAmount("ne", 22).mul(player.ne.points)))
        if(hasUpgrade('f',33)) mult = mult.div(upgradeEffect('f',33))
        if(hasUpgrade('f',34)) mult = mult.div(upgradeEffect('f',34))
        if(hasAchievement('a',71)) mult = mult.div(achievementEffect('a',71))
        return mult
    },
    gainExp() {
        let exp = one
        return exp
    },
    row: 3,
    layerShown(){return player.ne.unlocked||hasAchievement("a",53)},
    resetsNothing(){
        return hasMilestone("n",4);
    },
    hotkeys: [ 
        {key: "Shift+n", description: "Shift+N: 进行一次氖重置", onPress(){if(canReset(this.layer)) doReset(this.layer)}},
    ],
    milestones:{
        1:{
            requirementDescription: "4 氖",
            effectDescription: "解锁氖气球。",
            done(){return player.ne.points.gte(4)},
            unlocked(){return player.ne.unlocked},
        },
        2:{
            requirementDescription: "7 氖",
            effectDescription: "解锁霓虹灯。",
            done(){return player.ne.points.gte(7)},
            unlocked(){return hasMilestone("ne",1)},
        },
        3:{
            requirementDescription: "8 氖",
            effectDescription: "降低 光研究点 的成本底数。",
            done(){return player.ne.points.gte(8)},
            unlocked(){return hasMilestone("ne",2)},
        },
        4:{
            requirementDescription: "9 氖",
            effectDescription: "解锁新的氟化挑战。",
            done(){return player.ne.points.gte(9)},
            unlocked(){return hasMilestone("ne",3)},
        },
        5:{
            requirementDescription: "10 氖",
            effectDescription: "氖光灯也同样降低氦，锂和硼的价格。",
            done(){return player.ne.points.gte(10)},
            unlocked(){return hasMilestone("ne",4)},
        },
    },
    buyables: {
        11: {
            title: "霓虹灯增幅器",
            cost(x) {
                if (x === undefined) x = getBuyableAmount(this.layer, this.id);
                return new Decimal("1e40").mul(Decimal.pow(10, x));
            },
            display() {
                return "提升霓虹灯上限。<br>" +
                       "价格：" + "<span style='color:#FFFF7F;text-shadow:0 0 10px'>" + format(this.cost()) + "</span> 光子 <br>" +
                       "当前数量：" + formatWhole(getBuyableAmount(this.layer, this.id)) + "<br>";
            },
            canAfford() {
                    return player.p.photons.gte(this.cost());
            },
            buy() {
                player.p.photons = player.p.photons.sub(this.cost());
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1));
            },
            effect(x) {
                if (x === undefined) x = getBuyableAmount(this.layer, this.id);
                return x;
            },
            unlocked() { return true; }
        },
        21: {
            title: "氦光灯",
            cost() { return zero; },
            display() {
                return "将一个霓虹灯槽位分配给氦光灯。<br>" +
                       "当前数量：" + formatWhole(getBuyableAmount(this.layer, this.id)) + "<br>";
            },
            canAfford() {
                let used = getBuyableAmount("ne", 21).add(getBuyableAmount("ne", 22));
                let max  = getBuyableAmount("ne", 11);
                return used.lt(max);
            },
            buy() {
                setBuyableAmount("ne", 21, getBuyableAmount("ne", 21).add(1));
            },
            effect(x) {
                if (x === undefined) x = getBuyableAmount("ne", 21);
                return x.add(1);
                },
            unlocked() { return getBuyableAmount("ne", 11).gt(0); }
        },
        22: {
            title: "氖光灯",
            cost() { return zero; },
            display() {
                    return "将一个霓虹灯槽位分配给氖光灯。<br>" +
                       "当前数量：" + formatWhole(getBuyableAmount(this.layer, this.id)) + "<br>";
            },
            canAfford() {
                let used = getBuyableAmount("ne", 21).add(getBuyableAmount("ne", 22));
                let max = getBuyableAmount("ne", 11);
                return used.lt(max);
            },
            buy() {
                setBuyableAmount("ne", 22, getBuyableAmount("ne", 22).add(1));
            },
            effect(x) {
                if (x === undefined) x = getBuyableAmount("ne", 22);
                return x.add(1);
            },
            unlocked() { return getBuyableAmount("ne", 11).gt(0); }
        }
    },
    clickables: {
        11: {
            title() {
                return player.ne.confirmNeonRespec
                    ? "如果你确定重新分配霓虹灯，请再次点击（5 秒后自动取消）"
                    : "点击两次（防手滑）以清空霓虹灯分配";
            },
            unlocked() { return getBuyableAmount("ne", 11).gt(0); },
            canClick() { return true; },
            onClick() {
                if (player.ne.confirmNeonRespec) {
                    setBuyableAmount("ne", 21, zero);
                    setBuyableAmount("ne", 22, zero);
                    player.ne.confirmNeonRespec = false;
                } else {
                    player.ne.confirmNeonRespec = true;
                    player.ne.confirmNeonTime = player.ne.resetTime;
                }
            },
            style() {
                return { 'background-color': player.ne.confirmNeonRespec ? "#FFFFFF" : "#BFBFBF" };
            }
        }
    },
    update(diff) {
        if (player.ne && player.ne.confirmNeonRespec &&
            (player.ne.resetTime - player.ne.confirmNeonTime) > 5) {
            player.ne.confirmNeonRespec = false;
        }
    },
    tabFormat: {
        "主页": {
            content: [
                "main-display",
                "prestige-button",
                ["display-text",
                    function(){ return "你有 <span style='color:#FF3F3F;text-shadow:0 0 10px'>"+format(player.b.borane1)+"</span> 癸硼烷"; }
                ],
                "milestones"
            ],
            unlocked(){ return true; }
        },
        "霓虹灯": {
            content: [
                "main-display",
                "prestige-button",
                ["display-text",
                    function(){ return "你有 <span style='color:#FF3F3F;text-shadow:0 0 10px'>"+format(player.b.borane1)+"</span> 癸硼烷"; }
                ],
                ["display-text",
                    function(){ return "霓虹灯上限：<span style='color:#FF6600;text-shadow:0 0 10px'>"+formatWhole(getBuyableAmount("ne", 11))+"</span>"; }
                ],
                ["display-text",
                    function(){ 
                        let used = getBuyableAmount("ne", 21).add(getBuyableAmount("ne", 22));
                        let max  = getBuyableAmount("ne", 11);
                        return "剩余霓虹灯：<span style='color:#FF6600;text-shadow:0 0 10px'>"+formatWhole(max.sub(used))+"</span>"; }
                ],
                ["display-text",
                    function(){ return "氦光灯数量：<span style='color:#FFBBDD;text-shadow:0 0 10px'>"+formatWhole(getBuyableAmount("ne", 21))+"</span>"; }
                ],
                ["display-text",
                    function(){ return "氦光灯效果：加成温度点获取 <span style='color:#FFBBDD;text-shadow:0 0 10px'>"+formatWhole(getBuyableAmount("ne", 21).pow(player.ne.points).pow(getBuyableAmount("ne", 21).mul(player.ne.points)).add(1))+"</span> 倍"; }
                ],
                ["display-text",
                    function(){ return "氖光灯数量：<span style='color:#FF6600;text-shadow:0 0 10px'>"+formatWhole(getBuyableAmount("ne", 22))+"</span>"; }
                ],
                ["display-text",
                    function(){ return "氖光灯效果：降低氖价格 / <span style='color:#FF6600;text-shadow:0 0 10px'>"+formatWhole(getBuyableAmount("ne", 22).add(1).pow(getBuyableAmount("ne", 22).mul(player.ne.points)))+"</span> "; }
                ],
                "buyables",
                "clickables",
            ],
            unlocked(){ return hasMilestone("ne", 2); }
        },
    },    
    style: {
        background: "radial-gradient( #000000, #2F1F00, #000000)",
        minHeight: "100vh"
    },
})
addLayer("a", {
    name: "a",
    symbol: "A",
    startData() { return {
        unlocked: true,
    }},
    color: "#FFFF3F",
    row: "side",
    position: 1,
    tooltip() {
        return ("成就")
    },
    achievementPopups: true,
    achievements: {
        11: {
            name: "赢",
            done() {return player.points.gte(1e5)}, 
            tooltip: "获得 100000 中微子。<br>奖励：+1 中微子获取。", 
            effect() {return one},
            unlocked: true,
            style() {
                if (hasUpgrade("p",18)) {
                    return {'background-color': '#DFBF1F','box-shadow': '0 0 10px #bf9f1f, inset 0 1px 2px rgba(255,255,255,0.3)'};
                } else {
                    return {};
                }
            }
        },
        12: {
            name: "十万氢气",
            done() {return player.h.points.gte(1e5)}, 
            tooltip: "要求：获得 100000 氢。<br>奖励：解锁新的氢升级。", 
            unlocked: true,
            style() {
                if (hasUpgrade("p",18)) {
                    return {'background-color': '#DFBF1F','box-shadow': '0 0 10px #bf9f1f, inset 0 1px 2px rgba(255,255,255,0.3)'};
                } else {
                    return {};
                }
            }
        },
        13: {
            name: "热气球",
            done() {return player.h.balloon.gte(6)}, 
            tooltip: "要求：获得 6 气球。<br>奖励：取消转化氢的限制。", 
            unlocked: true,
            style() {
                if (hasUpgrade("p",18)) {
                    return {'background-color': '#DFBF1F','box-shadow': '0 0 10px #bf9f1f, inset 0 1px 2px rgba(255,255,255,0.3)'};
                } else {
                    return {};
                }
            }
        },
        14: {
            name: "氦人听闻",
            done() {return player.he.points.gte(56)}, 
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 56 氦。<br>奖励：已完成的成就个数加成中微子。<br>当前：${format(eff)}x`;
                } else {
                    return `要求：获得 56 氦。<br>奖励：已完成的成就个数加成中微子。<br>当前：1.00x`;
                }
            },
            effect() {
                let len = getAchievementCount();
                let exp = hasUpgrade("p",18) ? 0.75 : 0.5;
                return new Decimal(len).add(1).pow(exp).add(1);
            },
            unlocked: true,
            style() {
                if (hasUpgrade("p",18)) {
                    return {'background-color': '#DFBF1F','box-shadow': '0 0 10px #bf9f1f, inset 0 1px 2px rgba(255,255,255,0.3)'};
                } else {
                    return {};
                }
            }
        },
        15: {
            name: "勘探丰度",
            done() {return player.li.points.gte(8)}, 
            tooltip: "获得 8 锂。<br>奖励：第二层不再重置任何东西。", 
            unlocked: true,
            style() {
                if (hasUpgrade("p",18)) {
                    return {'background-color': '#DFBF1F','box-shadow': '0 0 10px #bf9f1f, inset 0 1px 2px rgba(255,255,255,0.3)'};
                } else {
                    return {};
                }
            }
        },
        16: {
            name: "讲个冷笑话",
            done() {return layers.he.temPointdivLicost().gte(100)}, 
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：温度点效果|祝融达到 / 100。<br>奖励：已完成的成就个数加成氢。<br>当前：${format(eff)}x`;
                } else {
                    return `要求：温度点效果|祝融达到 / 100。<br>奖励：已完成的成就个数加成氢。<br>当前：1.00x`;
                }
            },
            effect() {
                let len = getAchievementCount();
                let exp = hasUpgrade("p",18) ? 0.5 : 0.4;
                return new Decimal(len).add(1).pow(exp).add(1);
            },
            unlocked: true,
            style() {
                if (hasUpgrade("p",18)) {
                    return {'background-color': '#DFBF1F','box-shadow': '0 0 10px #bf9f1f, inset 0 1px 2px rgba(255,255,255,0.3)'};
                } else {
                    return {};
                }
            }
        },
        17: {
            name: "没完了是吧",
            done() {return player.he.clicks.gte(1000)||hasAchievement("a",17)},
            tooltip: "在一次第二行或更高的重置内点击 1000 次冷却氦按钮。",
            unlocked() {return hasAchievement("a",17)},
            style() {
                if (hasUpgrade("p",18)) {
                    return {'background-color': '#DFBF1F','box-shadow': '0 0 10px #bf9f1f, inset 0 1px 2px rgba(255,255,255,0.3)'};
                } else {
                    return {};
                }
            }
        },
        //图片还在制作中!
        21: {
            name: "坏结局",
            done() {return player.be.points.gte(1)},
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 1 铍。<br>奖励：已完成的成就个数降低氦价格。<br>当前：/ ${format(eff)}`;
                } else {
                    return `要求：获得 1 铍。<br>奖励：已完成的成就个数降低氦价格。<br>当前：/ 1.00`;
                }
            },
            effect() {
                let len = getAchievementCount();
                return new Decimal(len).add(1).pow(0.9).add(1);
            },
            unlocked() {return hasAchievement("a",16)}
        },
        22: {
            name: "电网",
            done() {return player.li.currentElectricity.gte(100)},
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 100 电能。<br>奖励：已完成的成就个数降低锂价格。<br>当前：/ ${format(eff)}`;
                } else {
                    return `要求：获得 100 电能。<br>奖励：已完成的成就个数降低锂价格。<br>当前：/ 1.00`;
                }
            },
            effect() {
                let len = getAchievementCount();
                return new Decimal(len).add(1).pow(0.8).add(1);
            },
            unlocked() {return hasAchievement("a",16)}
        },
        23: {
            name: "科学万岁",
            done() {return player.li.researchPoint.gte(10)},
            tooltip: "要求：获得 10 研究点。<br>奖励：成就 14 的效果也同样加成电能上限，并让电能流失速度降低 0.4%。", 
            effect() {
                let len = getAchievementCount();
                return new Decimal(len).add(1).pow(0.3).add(1);
            },
            unlocked() {return hasAchievement("a",16)}
        },
        24: {
            name: "稀世珍宝",
            done() {return player.be.prestiGems.gte(50)}, 
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 50 转生宝石。<br>奖励：已完成的成就个数加成铍。<br>当前：${format(eff)}x`;
                } else {
                    return `要求：获得 50 转生宝石。<br>奖励：已完成的成就个数加成铍。<br>当前：1.00x`;
                }   
            },
            effect() {
                let len = getAchievementCount();
                return new Decimal(len).add(1).pow(0.2).add(1);
            },
            unlocked() {return hasAchievement("a",16)}
        },
        25: {
            name: "电子云",
            done() {return player.p.electrons.gte(1000000)},
            tooltip: "要求：获得 1000000 电子。<br>奖励：解锁新层级。",
            unlocked() {return hasAchievement("a",16)}
        },
        26: {
            name: "轻松硼住",
            done() {return player.b.points.gte(1)},
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 1 硼。<br>奖励：已完成的成就个数加成温度点。<br>当前：${format(eff)}x`;
                } else {
                    return `要求：获得 1 硼。<br>奖励：已完成的成就个数加成温度点。<br>当前：1.00x`;
                }   
            },
            effect() {
                let len = getAchievementCount();
                return new Decimal(len).add(1).pow(1.1).add(1);
            },
            unlocked() {return hasAchievement("a",16)}
        },
        27: {
            name: "获得升级！",
            done() {return player.p.gluonForce.gte(3000)},
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 3000 强相互作用力。<br>奖励：已完成的成就个数加成强相互作用力。<br>当前：${format(eff)}x`;
                } else {
                    return `要求：获得 3000 强相互作用力。<br>奖励：已完成的成就个数加成强相互作用力。<br>当前：1.00x`;
                }   
            },
            effect() {
                let len = getAchievementCount();
                return new Decimal(len).add(1).pow(two.pow(0.5).sub(1)).add(1);
            },
            unlocked() {return hasUpgrade("p",102)}
        },
        31: {
            name: "硼胀",
            done() {return player.b.borane5.gte(1000)},
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 1000 乙硼烷。<br>奖励：已完成的成就个数降低硼价格。<br>当前：/ ${format(eff)}`;
                } else {
                    return `要求：获得 1000 乙硼烷。<br>奖励：已完成的成就个数降低硼价格。<br>当前：/ 1.00`;
                }
            },
            effect() {
                let len = getAchievementCount();
                return new Decimal(len).add(1).pow(0.7).add(1);
            },
            unlocked() {return hasAchievement("a",26)}
        },
        32: {
            name: "666大黑色元素",
            done() {return player.b.borane5.gte(1000)},
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 1 碳。<br>奖励：降低硼的成本指数。<br>当前：-${format(eff)}`;
                } else {
                    return `要求：获得 1 碳。<br>奖励：降低硼的成本指数。<br>当前：-0.00`;
                }
            },
            effect() {return 0.5;},
            unlocked() {return hasAchievement("a",26)}
        },
        33: {
            name: "增长率",
            done() {return player.c.entropy.gte(1000)},
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 1000 熵。<br>奖励：已完成的成就个数加成碳。<br>当前：x${format(eff)}`;
                } else {
                    return `要求：获得 1000 熵。<br>奖励：已完成的成就个数加成碳。<br>当前：x1.00`;
                }
            },
            effect() {
                let len = getAchievementCount();
                return new Decimal(len).add(1).pow(1.2).add(1);
            },
            unlocked() {return hasAchievement("a",26)}
        },
        34: {
            name: "突破",
            done() {return player.b.transcendCrystals.gte(200)},
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 200 超越水晶。<br>奖励：已完成的成就个数加成熵。<br>当前：x${format(eff)}`;
                } else {
                    return `要求：获得 200 超越水晶。<br>奖励：已完成的成就个数加成熵。<br>当前：x1.00`;
                }
            },
            effect() {
                let len = getAchievementCount();
                return new Decimal(len).add(1).pow(0.6).add(1);
            },
            unlocked() {return hasAchievement("a",26)}
        },
        35: {
            name: "盖亚！",
            done() {return player.p.photons.gte(20)},
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 20 光子。<br>奖励：已完成的成就个数加成电子。<br>当前：x${format(eff)}`;
                } else {
                    return `要求：获得 20 光子。<br>奖励：已完成的成就个数加成电子。<br>当前：x1.00`;
                }
            },
            effect() {
                let len = getAchievementCount();
                return new Decimal(len).add(1).pow(0.66686).add(1).floor();
            },
            unlocked() {return hasAchievement("a",26)}
        },
        36: {
            name: "冷气球",
            done() {return player.he.balloon.gte(10)},
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 10 氦气球。<br>奖励：气球也可以加成中微子。<br>当前：${format(eff)}x`;
                } else {
                    return `要求：获得 10 氦气球。<br>奖励：气球也可以加成中微子。<br>当前：1.00x`;
                }   
            },
            effect() {
                return player.h.balloon.add(2);
            },
            unlocked() {return hasUpgrade("p",102)}
        },
        41: {
            name: "天嘿了",
            done() {return player.n.points.gte(3000)},
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 3000 氮。<br>奖励：已完成的成就个数加成硼烷产能。<br>当前：x${format(eff)}`;
                } else {
                    return `要求：获得 3000 氮。<br>奖励：已完成的成就个数加成硼烷产能。<br>当前：x1.00`;
                }
            },
            effect() {
                let len = getAchievementCount();
                return new Decimal(len).add(1);
            },
            unlocked() {return hasAchievement("a",35)}
        },
        42: {
            name: "粘稠的",
            done() {return player.c.oil.gte(1855)},
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 1855 原油。<br>奖励：原油加成成就 14 的效果基础。<br>当前：x${format(eff)}`;
                } else {
                    return `要求：获得 1855 原油。<br>奖励：原油加成成就 14 的效果基础。<br>当前：x1.00`;
                }
            },
            effect() {
                return player.c.oil.add(1);
            },
            unlocked() {return hasAchievement("a",35)}
        },
        43: {
            name: "一个元-成就",
            done() {return getAchievementCount() >= 3240},
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 3240 已完成的成就个数。<br>奖励：已完成的成就个数加成光子。<br>当前：x${format(eff)}`;
                } else {
                    return `要求：获得 3240 已完成的成就个数。<br>奖励：已完成的成就个数加成光子。<br>当前：x1.00`;
                }
            },
            effect() {
                let len = getAchievementCount();
                return new Decimal(len).add(1).pow(0.65).add(1).floor();
            },
            unlocked() {return hasAchievement("a",35)}
        },
        44: {
            name: "这不是胀树",
            done() {return player.b.boraneGainFloorN.gte(1e39)},
            tooltip: "要求：获得 1e39 硼烷产能。<br>奖励：移除 粒子加速器|核心 的上限。",
            unlocked() {return hasAchievement("a",35)}
        },
        51: {
            name: "魔丸降世",
            done() {return player.f.points.gte(10)},
            tooltip: "要求：获得 10 氟。<br>奖励：解锁氟气球。",
            unlocked() {return hasAchievement("a",44)}
        },
        52: {
            name: "氮工程",
            done() {return totalAmmoniaTier() >= 6},
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：达到 6 合成氨阶层。<br>奖励：已完成的成就个数加成氮。<br>当前：x${format(eff)}`;
                } else {
                    return `要求：达到 6 合成氨阶层。<br>奖励：已完成的成就个数加成氮。<br>当前：x1.00`;
                }
            },
            effect() {
                let len = getAchievementCount();
                return new Decimal(len).add(1).pow(0.64).add(1).floor();
            },
            unlocked() {return hasAchievement("a",44)}
        },
        53: {
            name: "味大无需多言",
            done() {return player.f.points.gte(100000000)},
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 100000000 氟。<br>奖励：已完成的成就个数加成氧，并解锁新层级。<br>当前：x${format(eff)}`;
                } else {
                    return `要求：获得 100000000 氟。<br>奖励：已完成的成就个数加成氧，并解锁新层级。<br>当前：x1.00`;
                }
            },
            effect() {
                let len = getAchievementCount();
                return new Decimal(len).add(1).pow(0.02).add(1);
            },
            unlocked() {return hasAchievement("a",44)}
        },
        61: {
            name: "原神？！",
            done() {return player.c.oil.gte(1600000)},
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 1600000 原油。<br>奖励：降低氖的指数。<br>当前：-${format(eff)}`;
                } else {
                    return `要求：获得 1600000 原油。<br>奖励：降低氖的指数。<br>当前：-0.00`;
                }
            },
            effect() {
                return new Decimal(0.5);
            },
            unlocked() {return hasAchievement("a",53)}
        },
        62: {
            name: "带π",
            done() {return player.points.gte("1e31415")},
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 1e31415 中微子。<br>奖励：已完成的成就个数加成氟。<br>当前：x${format(eff)}`;
                } else {
                    return `要求：获得 1e31415 中微子。<br>奖励：已完成的成就个数加成氟。<br>当前：x1.00`;
                }
            },
            effect() {
                let len = getAchievementCount();
                return new Decimal(len).add(1).pow(0.01).add(1);
            },
            unlocked() {return hasAchievement("a",53)}
        },
        71: {
            name: "结束了？",
            done() {return player.b.points.gte(333)},
            tooltip: function() {
                if (hasAchievement(this.layer, this.id)) {
                    let eff = achievementEffect(this.layer, this.id);
                    return `要求：获得 333 硼。<br>奖励：已完成的成就个数降低氖价格，并解锁？？？<br>当前：/${format(eff)}`;
                } else {
                    return `要求：获得 333 硼。<br>奖励：已完成的成就个数加成氖价格，并解锁？？？<br>当前：/1.00`;
                }
            },
            effect() {
                let len = getAchievementCount();
                return new Decimal(len).add(1).pow(0.03).add(1);
            },
            unlocked() {return hasAchievement("a",62)}
        },
    },
    tabFormat:{
        '成就':{
            content:[
            //['infoboxes','main-text'],
            ['display-text', function() {
                let count = getAchievementCount();
                    return `你有 <h3 style="color: #FFFF3F; text-shadow:0 0 10px">${formatWhole(count)}</h3> 成就`;
            }],
            'achievements',
            ],
        },
    },
    style: {
        background: "linear-gradient(135deg, #000000, #3F1F00)",
        minHeight: "100vh"
    },
})
addLayer("t", {
    name: "t",
    symbol: "T",
    startData() { return {
        unlocked: true,
    }},
    color: "#39C5BB",
    row: "side",
    position: 2,
    tooltip() {
        return ("科学")
    },
    infoboxes: {
        "points": {
            title: "中微子",
            body: "中微子是一种电中性的基本粒子，通过弱相互作用和引力与其它物质发生相互作用，其中弱相互作用力程很短。中微子质量极小，历史上很长一段时间内人们认为中微子质量为零。由于中微子的上述性质，中微子与其它物质的相互作用很小，通常可以几乎不受阻碍地通过正常物质，因此很难被检测到。中微子是费米子，自旋是1/2。到目前为止，还没有实验表明中微子具有非零磁矩。中微子通常用希腊字母ν表示。<br>弱相互作用中产生的中微子有三种不同的味，分别是：电子中微子νe、μ子中微子νμ、τ子中微子ντ。在带电流反应中，每种味的中微子都与名字中对应味的带电轻子是关联出现的。现有粒子理论中，中微子有三个不同的质量本征态，具有特定味的中微子是三种质量对应量子态的线性叠加，中微子会在不同的味之间震荡。截至2024年，中微子的三个质量本征值目前为止尚不清楚，但是通过粒子实验和宇宙学观测得到了三个质量本征值平方差的上限。<br>每种味的中微子都存在其反粒子，被称为各自的反中微子，自旋是1/2且没有电荷。中微子和反中微子有符号相反的手性和弱同位旋。",
            style: { "border-color": "#FFFFFF" },
            titleStyle: { "background-color": "#FFFFFF" },
            bodyStyle: { "color": "#FFFFFF" }
        },
        "electrons": {
            title: "电子",
            body: "在标准模型中，电子属于第一代轻子，是基本粒子之一。在国际单位制中电子质量约为9.1093837139( 28 )× 10-31kg，电荷量是-1.602176634×10-19C。电子电荷量为负的基本电荷量。电子是费米子，自旋是1/2。根据泡利不相容原理，不会用同一个电子占据同一个量子态。<br>电子是原子的重要组成部分，原子由带正电的原子核和带负电的电子组成。由于原子核的结构与电子在轨道上的排布，不同的元素呈现出不同的物理性质。<br>在原子核物理中，电子被称为β粒子，β射线中的物质是电子。在粒子的反应中，还会形成电子的反粒子——正电子。正电子携带一个正的基本电荷，可以与电子湮灭产生γ射线光子/2。到目前为止，还没有实验表明中微子具有非零磁矩。中微子通常用希腊字母ν表示。",
            style: { "border-color": "#3F3FFF" },
            titleStyle: { "background-color": "#3F3FFF" },
            bodyStyle: { "color": "#FFFFFF" }
        },
        "photons": {
            title: "光子",
            body: "光束是由一粒一粒运动着的粒子流组成，这种粒子被称为光子（Photon），也叫光量子。它是传递电磁相互作用的基本粒子，是一种规范玻色子，在1905年由爱因斯坦提出，并在其光量子理论中成功解释了光电效应。",
            style: { "border-color": "#FFFF7F" },
            titleStyle: { "background-color": "#FFFF7F" },
            bodyStyle: { "color": "#FFFFFF" }
        },
        "h": {
            title: "氢",
            body: "氢是一种化学元素，在元素周期表中位于第一位，符号为 H。<br>氢在宇宙中广泛存在，是宇宙中最早形成的元素之一，也是宇宙中含量最丰富的元素，约占宇宙中所有可见物质质量的 75%。",
            style: { "border-color": "#FF66DD" },
            titleStyle: { "background-color": "#FF66DD" },
            bodyStyle: { "color": "#FFFFFF" }
        },
        "he": {
            title: "氦",
            body: "氦元素，化学符号He，原子序数2，是宇宙中第二轻的元素，仅次于氢。作为一种稀有气体，氦在地球大气中的含量相对较少，但在宇宙中的丰度却非常高。氦元素的原子结构极为稳定，其电子层仅有一个满壳层，因此化学性质极不活泼，很少与其他元素发生反应。<br>氦元素在1868年被发现，最初是通过分析太阳光谱中的特定线条而识别的。在地球上，氦主要从天然气田中提取，因其无色、无味、无毒且密度低的特性，被广泛应用于多个领域。在科学研究中，液态氦是冷却超导磁体的关键材料。在医疗领域，氦气用于磁共振成像（MRI）设备。此外，氦气还用于充填气球、激光技术、半导体制造等。",
            style: { "border-color": "#FFBBDD" },
            titleStyle: { "background-color": "#FFBBDD" },
            bodyStyle: { "color": "#FFFFFF" }
        },
        "li": {
            title: "锂",
            body: "锂（Lithium）是一种金属元素，被誉为绿色能源金属和“白色石油”，广泛应用于储能、化工、医药、冶金、电子工业等领域。锂位于元素周期表的第二周期IA族，元素符号为Li，它的原子序数为3，原子量为6.941，其熔点为180.5 ℃，沸点为1342 ℃，比热容为3.58 kJ/kg·K，单质锂为银白色质软金属，在所有已知金属中比重最轻。可与水反应，可溶于硝酸、液氨等溶液。锂属于碱金属，但它的化合物并不像其他的碱金属那么典型，因为锂的电荷密度很大并且有稳定的氦型双电子层，使得锂容易极化其他的分子或离子，自己本身却不容易受到极化。这一点就影响到它和它的化合物的稳定性。此外，由于锂的电极电势最负，在已知元素（包括放射性元素）中是金属活动性最强的。",
            style: { "border-color": "#DD0033" },
            titleStyle: { "background-color": "#DD0033" },
            bodyStyle: { "color": "#FFFFFF" }
        },
        "be": {
            title: "铍",
            body: "铍（Beryllium）是第二周期第二主族元素，原子序数为4，元素符号Be，是一种灰白色的碱土金属，属六方晶系，质硬，有展性。铍及其化合物都有剧毒。铍既能溶于酸也能溶于碱液，是两性金属，铍主要用于原子能反应堆材料，宇航工程材料，各种合金，X射线透射窗等。",
            style: { "border-color": "#55CC77" },
            titleStyle: { "background-color": "#55CC77" },
            bodyStyle: { "color": "#FFFFFF" }
        },
        "b": {
            title: "硼",
            body: "硼（Boron）是一种化学元素，元素符号是B。它是周期系IIIA族的第一个元素，原子结构为1s22s22p1，原子量为10.81。天然硼由两种稳定同位素构成。<br>约公元前200年，古埃及、罗马、巴比伦曾用硼砂制造玻璃和焊接黄金。法国化学家盖·吕萨克用金属钾还原硼酸制得单质硼。硼在地壳中的含量为0.001%。硼为黑色或棕色粉末。晶体硼外观为黑色，硬度仅次于金刚石，质地较脆。",
            style: { "border-color": "#992222" },
            titleStyle: { "background-color": "#992222" },
            bodyStyle: { "color": "#FFFFFF" }
        },
        "c": {
            title: "碳",
            body: "碳（Carbon）是一种非金属元素，化学符号为C，位于元素周期表的第二周期IVA族。拉丁语为Carbonium，意为“煤、木炭”。汉字“碳”字由木炭的“炭”字加石字旁构成，从“炭”字音。碳是一种很常见的元素，以多种形式广泛存在于大气和地壳之中。<br>碳的稳定同位素是¹²C和¹³C，二者在自然界的相对丰度是98.892%（¹²C）和1.108%（¹³C）；在碳的放射性同位素中，寿命最长的是¹⁴C。¹⁴C在¹⁴N（n，p）¹⁴C反应中形成，会发生β衰变，其半衰期为5730a。<br>碳是生命的关键，而且根据定义也出现在所有的有机化合物中。对生命的研究属于生物化学的研究范畴。例如乙烯气体（C₂H₄）可以催熟西红柿。<br>碳是生物界的支柱元素，是当今的主要能源，也是化工、冶金等工业的重要原料以及合金的重要组分。一般由天然游离矿开采。",
            style: { "border-color": "#555555" },
            titleStyle: { "background-color": "#555555" },
            bodyStyle: { "color": "#FFFFFF" }
        },
        "n": {
            title: "氮",
            body: "氮是一种化学元素，化学符号为N，原子序数为7。在自然界中，氮主要以单质形态存在，即氮气（N₂）。氮气是一种无色、无味且化学性质相对惰性的气体，占据了地球大气总体积的约78%，是大气中含量最多的成分。<br>氮在生物体内具有极为重要的作用，它是蛋白质、核酸等生命大分子的关键组成元素，对生物体的结构和功能至关重要。在生态系统中，氮循环是核心环节之一，涵盖了固氮、氨化、硝化和反硝化等多个过程，这些过程维持了氮元素在生物圈和环境中的动态平衡。<br>在工业领域，氮的应用极为广泛。它是生产化肥、硝酸和炸药的重要原料，对农业生产和工业制造意义重大。此外，液态氮由于其极低的温度，被广泛应用于冷冻、医疗等领域，如冷冻保存生物样本和低温治疗等。氮的化合物种类繁多，不仅对人类生活有着深远影响，也在科学研究中占据重要地位。",
            style: { "border-color": "#000000" },
            titleStyle: { "background-color": "#000000","color":"#FFFFFF" },
            bodyStyle: { "color": "#FFFFFF" }
        },
        "o": {
            title: "氧",
            body: "氧，元素周期表第二周期、第ⅥA族非金属元素，元素符号O，原子序数8，相对原子质量15.9994，电负性仅次于氟。氧是地壳中最丰富、分布最广的元素，也是构成生物界与非生物界最重要的元素，在地壳的含量为48.6%。单质氧在大气中占20.9%。除了¹⁶O外，还有¹⁷O和¹⁸O等同位素。<br>氧通常的单质形态氧气，无色无味，密度为1.43g/L，液态相对密度为1.14（-183℃），固态相对密度为1.426（-252.5℃），熔点-218.8℃，沸点-183.1℃。氧气不易溶于水、乙醇和有机溶剂。 [1]实验室可用氯酸钾或硝酸钾热分解制备氧气，也可用重金属氧化物热分解或金属过氧化物与水和酸反应制备；工业上采用液态空气分馏方法制备氧气。 氧气是动物维持生命过程和燃烧过程的必要物质，广泛应用于冶金、化工、环保等领域。<br>除惰性气体、卤素及一些不活泼金属（如金元素）外，氧能与所有的金属和非金属直接反应。可与活泼金属形成过氧化物和超氧化物。",
            style: { "border-color": "#BBDDFF" },
            titleStyle: { "background-color": "#BBDDFF" },
            bodyStyle: { "color": "#FFFFFF" }
        },
        "f": {
            title: "氟",
            body: "氟（Fluorine）是一种非金属化学元素，化学符号为F，原子序数为9。氟是卤族元素之一，属周期系ⅦA族，在元素周期表中位于第二周期。氟元素的单质是F2，它是一种淡黄色、有剧毒的气体。氟气的腐蚀性很强，化学性质极为活泼，是氧化性最强的物质之一，甚至可以和部分惰性气体在一定条件下反应 [2]。氟是特种塑料、橡胶和冷冻剂（氟氯烷）中的关键元素。",
            style: { "border-color": "#7FFF3F" },
            titleStyle: { "background-color": "#7FFF3F" },
            bodyStyle: { "color": "#FFFFFF" }
        },
        "ne": {
            title: "氖",
            body: "氖（Neon）（旧译作氝，讹作氞），是一种化学元素，元素符号是Ne，原子序数10，是一种无色的稀有气体，把它放电时呈橙红色。氖最常用在霓虹灯之中。空气中含有少量氖。属零族元素，化学性质极不活泼。",
            style: { "border-color": "#FF6600" },
            titleStyle: { "background-color": "#FF6600" },
            bodyStyle: { "color": "#FFFFFF" }
        },
    },
    tabFormat:{
        '科学':{
            content: function() {
                let components = [
                    ['infobox', 'points'], 
                ];
                if (hasUpgrade("p",55)) components.push(['infobox', 'electrons']);
                if (hasUpgrade("b",55)) components.push(['infobox', 'photons']);
                if (player.h.unlocked) components.push(['infobox', 'h']);
                if (player.he.unlocked) components.push(['infobox', 'he']);
                if (player.li.unlocked) components.push(['infobox', 'li']);
                if (player.be.unlocked) components.push(['infobox', 'be']);
                if (player.b.unlocked) components.push(['infobox', 'b']);
                if (player.c.unlocked) components.push(['infobox', 'c']);
                if (player.n.unlocked) components.push(['infobox', 'n']);
                if (player.o.unlocked) components.push(['infobox', 'o']);
                if (player.f.unlocked) components.push(['infobox', 'f']);
                if (player.ne.unlocked) components.push(['infobox', 'ne']);
                return components;
            },
        },
    },
    style: {
        background: "linear-gradient(135deg, #000000, #1F3F3F)",
        minHeight: "100vh"
    },
})
addLayer("s", {
    name: "s",
    symbol: "S",
    startData() { return {
        unlocked: true,         
        activeChallenge: null, 
    }},
    color: "#FF0000",
    row: "side",
    position: 4,               
    layerShown() { return player.points.gte("1e35000")||player.s.activeChallenge == 11; },
    tooltip() {
        return ("？？？")
    },
    challenges: {
        11: {
            name: "电子能级跃迁与核聚变 I",
            challengeDescription: "无法退出。强制进行一次第五行重置。获得巨大的削弱。", 
            rewardDescription: "解锁？？？。",
            
            canComplete() {
                return false;
            },
            canExit: false,
            
            exitButtonText: "无法退出",
            confirmText: "警告：进入此挑战后你将无法退出！\n并且会强制重置前四行与基本粒子（P）层的所有进度。\n\n确定要进入吗？",
            
            onEnter() {
                layerDataReset("p");
                player.points = getStartPoints();

                for (let lr in layers) {
                    if (layers[lr].row !== undefined && typeof layers[lr].row === "number" && layers[lr].row <= 3) {
                        layerDataReset(lr);
                    }
                }
                
                fixSave();
                updateTemp();
                updateTemp();
                needCanvasUpdate = true;

                switchBgm(CHALLENGE_BGM);
            },
            style() { return { width: "900px" } },
            unlocked() {
                return true;
            }
        },
    },
    tabFormat:{
        '？？？':{
            content:[
                'challenges',
            ],
        },
        '削弱':{
            content:[
                ["display-text",
                    function(){ if(player.s.activeChallenge == 11) return "0.中微子获得一个软上限。"; }
                ],   
            ],
        },
    },
    style: {
        background: "linear-gradient(135deg, #FF0000, #000000, #FF0000)",
        minHeight: "100vh"
    },
})
function makeFluorineMainDisplay(shouldShow) {
    return function (data) {
        const layer = this.layer;
        const show = shouldShow();
        const fluorTag = show
            ? `<span style="color:#7FFF3F;text-shadow:0 0 10px #7FFF3F;font-weight:bold;">氟化</span> `
            : '';
        const prefix = player[layer].points.lt('1e1000') ? '你有 ' : '';
        const formatted = data
            ? format(player[layer].points, data)
            : formatWhole(player[layer].points);

        let out = `${prefix}<h2 style="color:${tmp[layer].color};text-shadow:0px 0px 10px ${tmp[layer].color}">${formatted}</h2> ${fluorTag}${tmp[layer].resource}`;
        if (layers[layer].effectDescription) {
            out += `, <span>${run(layers[layer].effectDescription, layers[layer])}</span>`;
        }
        out += '<br><br>';
        return out;
    };
}

layers.h.mainDisplay = makeFluorineMainDisplay(fluorineHydrogenCompleted);
layers.li.mainDisplay = makeFluorineMainDisplay(fluorineLithiumCompleted);
layers.be.mainDisplay = makeFluorineMainDisplay(fluorineBerylliumCompleted);
layers.b.mainDisplay = makeFluorineMainDisplay(fluorineBoronCompleted);
layers.c.mainDisplay = makeFluorineMainDisplay(fluorineCarbonCompleted);
layers.n.mainDisplay = makeFluorineMainDisplay(fluorineNitrogenCompleted);
layers.o.mainDisplay = makeFluorineMainDisplay(fluorineOxygenCompleted);
layers.f.mainDisplay = makeFluorineMainDisplay(fluorineFluorineCompleted);
layers.he.mainDisplay = makeFluorineMainDisplay(fluorineHeliumCompleted);

layers.h.prestigeButtonText  = makeFluorinePrestigeButtonText(fluorineHydrogenCompleted);
layers.li.prestigeButtonText = makeFluorinePrestigeButtonText(fluorineLithiumCompleted);
layers.be.prestigeButtonText = makeFluorinePrestigeButtonText(fluorineBerylliumCompleted);
layers.b.prestigeButtonText  = makeFluorinePrestigeButtonText(fluorineBoronCompleted);
layers.c.prestigeButtonText = makeFluorinePrestigeButtonText(fluorineCarbonCompleted);
layers.n.prestigeButtonText = makeFluorinePrestigeButtonText(fluorineNitrogenCompleted);
layers.o.prestigeButtonText  = makeFluorinePrestigeButtonText(fluorineOxygenCompleted);
layers.f.prestigeButtonText  = makeFluorinePrestigeButtonText(fluorineFluorineCompleted);
layers.he.prestigeButtonText  = makeFluorinePrestigeButtonText(fluorineHeliumCompleted);