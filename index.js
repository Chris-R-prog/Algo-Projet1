const prompt = require("prompt-sync")();

console.log(" ");
console.log("RANMA 1/2");
console.log(" ");
console.log(
  " Vous êtes un lycéen adepte des arts martiaux. Vous avez été maudit lors d'un voyage en Chine et l'eau froide vous transforme en fille alors que l'eau chaude vous retransforme en garçon. "
);
console.log(" ");
console.log(
  "Vous êtes hébergé chez un vieil ami de votre père. Il a une fille Akané qui est la coqueluche du lycée. Tous les matin ses prétendants vous défient car ils sont jaloux, vous devez chaque jour vaincre tous vos adversaires. Ce matin que faites-vous ?"
);
console.log(" ");
console.log(
  "Choix 1 : Vous sautez au-dessus de la mêlée et vous précipitez en classe pour être à l'heure."
);
console.log(" ");
console.log(
  "Choix 2 : Vous vous disputez avec Akané car ce sont ses prétendants et vous en avez assez."
);
console.log(" ");
let alt = parseFloat(prompt("Quel est votre choix ? (1 ou 2) : "));

while (alt != 0) {
  console.log(" ");
  console.log("********");
  console.log(" ");
  switch (alt) {
    case 1:
      console.log(
        "Pas de chance, un des prétendants connaissant votre faiblesse vous jette de l'eau à la figure et vous vous transformez en fille. Vous devez maintenant trouver de l'eau chaude avant le début des cours."
      );
      console.log(" ");
      console.log(
        "Choix 3 : Vous vous précipitez vers l'infirmerie espérant que personne ne remarquera que vous n'êtes pas une des élèves du lycée."
      );
      console.log(" ");
      console.log("Choix 4 : Vous demandez de l'aide à Akané.");
      alt = parseFloat(prompt("Quel est votre choix ? (3 ou 4) : "));

      if (alt === 3 || alt === 4) {
        break;
      } else {
        console.log("Le choix que vous avez fait n'est pas valide");
        alt = 1;
        break;
      }

    case 2:
      console.log(
        "Akané déteste ses prétendants mais elle ne loupe jamais une occasion de se disputer avec vous. Elle vous lance un défi car elle est excellente en arts martiaux aussi."
      );
      console.log(" ");
      console.log(
        "Choix 5 : Vous acceptez le défi, vous en avez assez que ses prétendants déclanchent une véritable mélée à l'entrée du lycée tous les matins."
      );
      console.log(" ");
      console.log(
        "Choix 6 : Vous refusez le défi d'Akané, ça ne vous dit rien de vous battre contre elle."
      );
      alt = parseFloat(prompt("Quel est votre choix ? (5 ou 6) : "));

      if (alt === 5 || alt === 6) {
        break;
      } else {
        console.log("Le choix que vous avez fait n'est pas valide");
        alt = 2;
        break;
      }

    case 3:
      console.log(
        "En chemin vous rencontrez le capitaine de l'équipe de Kendo de l'école. Il est amoureux de votre version féminine."
      );
      console.log(" ");
      console.log(
        "Choix 7 : Vous appelez Akane sachant que le capitaine de l'équipe de Kendo est aussi amoureux d'elle."
      );
      console.log(" ");
      console.log(
        "Choix 8 : Pressé de vous débarrasser de l'obstacle pour retrouver votre forme normale, vous engagez immédiatement le combat."
      );
      alt = parseFloat(prompt("Quel est votre choix ? (7 ou 8) : "));

      if (alt === 7 || alt === 8) {
        break;
      } else {
        console.log("Le choix que vous avez fait n'est pas valide");
        alt = 3;
        break;
      }

    case 4:
      console.log(
        "Akané compatit à votre situation, et s’apprête à vous retransformer en garçon avec une bouilloire d’eau chaude. Malheureusement, Ryoga un de ses prétendants veut vous faire exclure du Lycée et l’empêche de verser l’eau. "
      );
      console.log(" ");
      console.log(
        "Choix 9 : Comme vous devez aller en classe vous lancez un défit à Ryoga pour le lendemain à la fin des cours. "
      );
      console.log(" ");
      console.log(
        "Choix 10 : Furieux qu’il vous empêche de retrouver votre forme normale, vous engagez le combat. "
      );
      alt = parseFloat(prompt("Quel est votre choix ? (9 ou 10) : "));

      if (alt === 9 || alt === 10) {
        break;
      } else {
        console.log("Le choix que vous avez fait n'est pas valide");
        alt = 4;
        break;
      }

    case 5:
      console.log(
        "Vous le savez se battre contre Akané n’est jamais une bonne idée car ses prétendants lui prêtent toujours main forte. L’un des plus forts Ryoga la défend immédiatement et vous défie. "
      );
      console.log(" ");
      console.log(
        "Choix 11 : Vous acceptez son défi, un peu soulagé de ne pas vous battre contre Akané."
      );
      console.log(" ");
      console.log(
        "Choix 12 : Vous savez que Ryoga a été maudit aussi et vous l’arrosez d’eau froide pour le faire se transformer en petit cochon domestique. "
      );
      alt = parseFloat(prompt("Quel est votre choix ? (11 ou 12) : "));

      if (alt === 11 || alt === 12) {
        break;
      } else {
        console.log("Le choix que vous avez fait n'est pas valide");
        alt = 5;
        break;
      }

    case 6:
      console.log(
        "Vous ne vous risquez pas à ennuyer Akané. Malheureusement elle est très en colère et refuse de laisser tomber. Elle jette de l'eau froide dans votre direction pour que vous vous transformiez en fille. "
      );
      console.log(" ");
      console.log(
        "Choix 13 : Vous esquivez en lui tirant la langue. Ca lui apprendra."
      );
      console.log(" ");
      console.log(
        "Choix 14 : Pour faire enrager Akané vous vous laissez transformer en fille. "
      );
      alt = parseFloat(prompt("Quel est votre choix ? (13 ou 14) : "));

      if (alt === 13 || alt === 14) {
        break;
      } else {
        console.log("Le choix que vous avez fait n'est pas valide");
        alt = 6;
        break;
      }

    case 7:
      console.log(
        "Akané vous aide immédiatement à le mettre hors d'état de nuire et vous retrouvez votre apparence de garçon grâce à son aide. Malheureusement c'est sans compter avec l'arrivée l'amazone Shampoo qui vous poursuit depuis que vous l'avez vaincue en combat singulier. Elle doit vous épouser ou vous tuer. "
      );
      console.log(" ");
      console.log(
        "Choix 15 : Vous engagez le combat contre Shampoo qui est une adversaire redoutable. "
      );
      console.log(" ");
      console.log(
        "Choix 16 : Vous pensez que Shampoo ne vous poursuivra pas si vous allez en classe et vous fuyez pour aller en cours. "
      );
      alt = parseFloat(prompt("Quel est votre choix ? (15 ou 16) : "));

      if (alt === 15 || alt === 16) {
        break;
      } else {
        console.log("Le choix que vous avez fait n'est pas valide");
        alt = 7;
        break;
      }

    case 8:
      console.log(
        "Sous votre apparence féminine vous avez un peu plus de mal à vaincre le capitaine de l’équipe de Kendo mais vous prenez rapidement le dessus. Victoire de courte durée car Ryoga votre éternel rival et prétendant d’Akané vous complique la vie. Vous vous apprêtez à l'affronter mais une nouvelle adversaire s'en débarasse pour vous, Shampoo l'amazone qui a juré la mort de votre avatar féminin.  "
      );
      console.log(" ");
      console.log("Choix 15 : Vous faites face à Shampoo sans crainte. ");
      console.log(" ");
      console.log(
        "Choix 16 : Vous fuyez tout ce beau monde bien décidé à retrouver votre apparence normale pour aller en cours.  "
      );
      alt = parseFloat(prompt("Quel est votre choix ? (15 ou 16) : "));

      if (alt === 15 || alt === 16) {
        break;
      } else {
        console.log("Le choix que vous avez fait n'est pas valide");
        alt = 8;
        break;
      }

    case 9:
      console.log(
        "Vous savez que Ryoga n’a aucun sens de l’orientation et qu’il ne sera pas au rendez-vous le lendemain, la voie est libre et vous retrouvez votre forme de garçon dans la foulée. Hélas l’amazone Shampoo vous a retrouvé, vous l’avez vaincue en combat singulier et à présent elle doit vous épouser ou vous tuer. "
      );
      console.log(" ");
      console.log(
        "Choix 15 : Vous engagez le combat contre Shampoo qui refuse de vous laisser tranquille. "
      );
      console.log(" ");
      console.log(
        "Choix 16 : Vous en avez assez de ce cirque tous les matins et vous fuyez pour aller en cours. "
      );
      alt = parseFloat(prompt("Quel est votre choix ? (15 ou 16) : "));

      if (alt === 15 || alt === 16) {
        break;
      } else {
        console.log("Le choix que vous avez fait n'est pas valide");
        alt = 9;
        break;
      }

    case 10:
      console.log(
        "Vous recevez l’aide inattendue du capitaine de l’équipe de Kendo qui est amoureux de votre moi féminin. À vous deux, vous avez tôt fait de renvoyer Ryoga dans ses pénates et vous vous apprêtez à faire face aux déclarations enflammées de votre allié. L'arrivée de l’amazone Shampoo coupe court à votre réponse musclée sur le sujet. Vous l’avez vaincue en combat singulier, à présent elle doit vous épouser ou vous tuer et vous poursuit sans cesse. "
      );
      console.log(" ");
      console.log("Choix 15 : Vous engagez le combat contre Shampoo. ");
      console.log(" ");
      console.log(
        "Choix 16 : Vous les laissez se débrouiller entre eux et vous filez en cours. "
      );

      alt = parseFloat(prompt("Quel est votre choix ? (15 ou 16) : "));

      if (alt === 15 || alt === 16) {
        break;
      } else {
        console.log("Le choix que vous avez fait n'est pas valide");
        alt = 10;
        break;
      }

    case 11:
      console.log(
        "Ryoga ne recule devant aucune bassesse pour vous causer des ennuis et il vous transforme en fille en vous aspergeant d'eau froide. Vous l’envoyez valser furieux/se, mais une autre rivale se présente, Shampoo l’amazone. Elle a juré la mort de votre avatar féminin et rien se semble pouvoir l'arrêter dans ses tentative d'y parvenir. "
      );
      console.log(" ");
      console.log(
        "Choix 15 : Elle a dépassé les bornes vous engagez le combat. "
      );
      console.log(" ");
      console.log(
        "Choix 16 : Vous la plantez là et vous vous précipitez en cours en espérant avoir le temps de récupérer de l'eau chaude au passage. "
      );
      alt = parseFloat(prompt("Quel est votre choix ? (15 ou 16) : "));

      if (alt === 15 || alt === 16) {
        break;
      } else {
        console.log("Le choix que vous avez fait n'est pas valide");
        alt = 11;
        break;
      }

    case 12:
      console.log(
        "Il se venge en se réfugiant dans les bras d’Akané qui s’en prend immédiatement à vous, croyant que vous voulez faire du mal à son animal de compagnie préféré. Votre dispute est interrompue par l’arrivée de l’Amazone Shampoo qui a juré de vous épouser ou de vous tuer après avoir été vaincue en combat singulier. "
      );
      console.log(" ");
      console.log(
        "Choix 15 : Vous engagez le combat en vous disant que vous vous occuperez de ce traître de Ryoga après. "
      );
      console.log(" ");
      console.log(
        "Choix 16 : Écœuré vous les plantez tous et vous partez en direction du bâtiment principal de l'école. "
      );
      alt = parseFloat(prompt("Quel est votre choix ? (15 ou 16) : "));

      if (alt === 15 || alt === 16) {
        break;
      } else {
        console.log("Le choix que vous avez fait n'est pas valide");
        alt = 12;
        break;
      }

    case 13:
      console.log(
        "Vous gardez votre apparence de garçon mais vous vous retrouvez confronté à une adversaire redoutable, Shampoo l’amazone qui a juré de vous épouser ou de vous tuer depuis que vous l’avez vaincue en combat singulier. "
      );
      console.log(" ");
      console.log(
        "Choix 15 : Vous engagez le combat en vous disant que ça lui servira de leçon. "
      );
      console.log(" ");
      console.log(
        "Choix 16 : Rien ne vous énerve plus que cet embroglio sentimental, vous fuyez !"
      );
      alt = parseFloat(prompt("Quel est votre choix ? (15 ou 16) : "));

      if (alt === 15 || alt === 16) {
        break;
      } else {
        console.log("Le choix que vous avez fait n'est pas valide");
        alt = 13;
        break;
      }

    case 14:
      console.log(
        "Votre triomphe est de courte durée. Le grabuge a attiré deux nouveaux adversaires : l’amazone Shampoo et le capitaine de l’équipe de Kendo de l’école. La première veut tuer votre moi féminin, l’autre est amoureux d’elle et vous propose de vous protéger contre la promesse de devenir sa petite amie. "
      );
      console.log(" ");
      console.log(
        "Choix 15 : Vous engagez le combat contre les deux, vous ne supportez ni l'un ni l'autre. "
      );
      console.log(" ");
      console.log(
        "Choix 16 : Bientôt l'heure d'aller en cours tout ça ne mérite pas que vous soyez en retard."
      );
      alt = parseFloat(prompt("Quel est votre choix ? (15 ou 16) :"));

      if (alt === 15 || alt === 16) {
        break;
      } else {
        console.log("Le choix que vous avez fait n'est pas valide");
        alt = 14;
        break;
      }

    case 15:
      console.log(
        "C'est toujours compliqué un duel avec Shampoo car la battre ne fait que renforcer le serment qu'elle a fait en tant qu'Amazone. Ignomignieusement elle s'aspèrge d'eau froide et... se transforme en chat. Votre terreur des félins est proverbiale. Cela modifie immédiatement votre personnalité et vous vous prenez pour un chat aussi (sans vous transformer ça n'est pas la même malédiction)"
      );
      console.log(" ");
      console.log(
        "Choix 17 : Vous bondissez pour vous réfugier loin du félin qui vous terrorise."
      );
      console.log(" ");
      console.log("Choix 18 : Vous engagez le combat. ");
      alt = parseFloat(prompt("Quel est votre choix ? (17 ou 18) : "));

      if (alt === 17 || alt === 18) {
        break;
      } else {
        console.log("Le choix que vous avez fait n'est pas valide");
        alt = 15;
        break;
      }

    case 16:
      console.log(
        "Vous êtes presque tiré d’affaire mais pas de chance un énorme panda qui n’est autre que votre père (maudit lui aussi) a décidé de venir s’assurer que vous prenez au sérieux son ordre d’être le fiancé d’Akané."
      );
      console.log(" ");
      console.log(
        "Choix 19 : Vous engagez immédiatement le combat avec votre père car vous ne voulez pas vous fiancer si jeune et vous voulez être libre de choisir avec qui vous vous engangez."
      );
      console.log(" ");
      console.log(
        "Choix 20 : Vous bondissez au dessus de votre père qui se trouve confronté à tous les adversaires qui se sont lancés à votre pousuite."
      );
      alt = parseFloat(prompt("Quel est votre choix ? (19 ou 20) : "));

      if (alt === 19 || alt === 20) {
        break;
      } else {
        console.log("Le choix que vous avez fait n'est pas valide");
        alt = 16;
        break;
      }

    case 17:
      console.log(
        "Shampoo/chat vous poursuit mais se retrouve nez à nez avec un énorme panda qui n’est autre que votre père venu s’assurer que sa volonté de vous fiancer à Akané est respectée malgré la mélée quotidienne que vous suscitez au lycée."
      );
      console.log(" ");
      console.log(
        "Choix 18 : Vous engagez immédiatement le combat avec votre père térrorisé par Shampoo que vous voulez fuir le plus rapidement possible."
      );
      console.log(" ");
      console.log(
        "Choix 20 : Vous bondissez au dessus du gros panda que vous n'avez même pas reconnu."
      );
      alt = parseFloat(prompt("Quel est votre choix ? (18 ou 20) : "));

      if (alt === 18 || alt === 20) {
        break;
      } else {
        console.log("Le choix que vous avez fait n'est pas valide");
        alt = 17;
        break;
      }

    case 18:
      console.log(
        "Vous êtes d'une force redoutable quand vous vous prenez pour un chat et vous avez tôt fait de remporter la victoire. Akané que vous aimez beaucoup en tant que félin, intervient finalement pour que tout rentre dans l'ordre, elle vous attrape par le col de votre uniforme et vous traîne en classe juste avant le début des cours. Vous passez la matinée sur ses genoux toujours persuadé d'être un chat. Visiblement le personnel et les autres élèves en ont vu d'autres, ils ne le remarquent même pas. FIN"
      );
      alt = 0;
      break;

    case 19:
      console.log(
        "Ce traître verse de l'eau sur Shampoo qui se transforme en chat. Les félins provoquent une terreur absolue chez vous et votre personnalité s'altère, vous vous prenez immédiatement pour un chat aussi."
      );
      console.log(" ");
      console.log("Choix 18 : Vous engagez le combat fou de terreur !");
      console.log(" ");
      console.log("Choix 20 : Vous fuyez la mélée une nouvelle fois.");
      alt = parseFloat(prompt("Quel est votre choix ? (18 ou 20) :"));

      if (alt === 18 || alt === 20) {
        break;
      } else {
        console.log("Le choix que vous avez fait n'est pas valide");
        alt = 19;
        break;
      }

    case 20:
      console.log(
        "Akané que vous aimez beaucoup en tant que félin, intervient finalement pour que tout rentre dans l'ordre, elle vous attrape par le col de votre uniforme et vous traîne en classe juste avant le début des cours. Vous passez la matinée sur ses genoux toujours persuadé d'être un chat. Visiblement le personnel et les autres élèves en ont vu d'autres, ils ne le remarquent même pas. FIN"
      );
      alt = 0;
      break;
  }
}
