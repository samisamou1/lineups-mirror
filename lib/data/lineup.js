const lineups = {
    ascent: {
        sova: [
            {
                id: 1,
                site: "B",
                side: "attack",
                ability: "Recon Bolt",
                video: "https://www.youtube.com/watch?v=fYMeB_xP3bg",
                reveal: "https://www.youtube.com/watch?v=fYMeB_xP3bg",
                description: "Flèche depuis le jardin pour scanner site A.",
                technique: {
                    bounces: 1,
                    charge: "full",
                    from: "garden",
                    landing: "top of site box"
                }
            },
            {
                id: 2,
                site: "B",
                side: "defense",
                ability: "Shock Dart",
                video: "https://www.youtube.com/watch?v=fYMeB_xP3bg",
                reveal: "recon-b.png",
                description: "Shock Dart pour deny plant B depuis spawn.",
                technique: {
                    bounces: 2,
                    charge: "half",
                    from: "defender spawn",
                    landing: "default B"
                }
            },
            {
                id: 3,
                site: "C",
                side: "defense",
                ability: "Shock Dart",
                video: "https://www.youtube.com/watch?v=fYMeB_xP3bg",
                description: "Shock Dart pour deny plant C depuis spawn.",
                technique: {
                    bounces: 2,
                    charge: "half",
                    from: "defender spawn",
                    landing: "default C"
                }
            },
            {
                id: 4,
                site: "C",
                side: "postplant",
                ability: "Shock Dart",
                video: "https://www.youtube.com/watch?v=fYMeB_xP3bg",
                description: "Shock Dart pour deny plant C depuis spawn.",
                technique: {
                    bounces: 2,
                    charge: "half",
                    from: "defender spawn",
                    landing: "default C"
                }
            }
        ],
        viper: [
            {
                id: 1,
                site: "A",
                side: "attack",
                ability: "Snake Bite",
                video: "https://www.youtube.com/watch?v=fYMeB_xP3bg",
                description: "Molly pour deny plant default sur A.",
                technique: {
                    from: "tree",
                    landing: "default plant"
                }
            }
        ],
        phoenix: [
            {
                id: 1,
                site: "B",
                side: "defense",
                ability: "Hot Hands",
                video: "https://www.youtube.com/watch?v=fYMeB_xP3bg",
                description: "Flamme pour empêcher l'entrée sur B main.",
                technique: {
                    from: "market",
                    landing: "main door"
                }
            }
        ]
    },

    icebox: {
        viper: [
            {
                id: 1,
                site: "B",
                side: "defense",
                ability: "Snake Bite",
                video: "https://www.youtube.com/watch?v=fYMeB_xP3bg",
                description: "Molly depuis kitchen pour bloquer le spike.",
                technique: {
                    from: "kitchen",
                    landing: "default plant"
                }
            },
            {
                id: 2,
                site: "A",
                side: "attack",
                ability: "Snake Bite",
                video: "https://www.youtube.com/watch?v=fYMeB_xP3bg",
                description: "Lineup post-plant depuis spawn pour A default.",
                technique: {
                    from: "attacker spawn",
                    landing: "default plant"
                }
            }
        ],
        kayo: [
            {
                id: 1,
                site: "A",
                side: "attack",
                ability: "FRAG/ment",
                video: "https://www.youtube.com/watch?v=fYMeB_xP3bg",
                description: "Pour clear yellow depuis A main.",
                technique: {
                    from: "main",
                    landing: "behind yellow"
                }
            }
        ],
        brimstone: [] // Pas de lineup actuellement
    },

    haven: {
        sova: [
            {
                id: 1,
                site: "C",
                side: "defense",
                ability: "Recon Bolt",
                video: "https://www.youtube.com/watch?v=Vm7_ZLchAYk",
                description: "Flèche pour scanner site C depuis link B",
                technique: {
                    bounces: 1,
                    charge: "3",
                    from: "B link",
                    landing: "site C"
                }
            }
        ]
    },
};

export default lineups;
