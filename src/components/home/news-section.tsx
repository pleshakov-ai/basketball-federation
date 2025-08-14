"use client"

import Link from "next/link"
import { Button, Card, CardBody, CardHeader, Chip } from "@heroui/react"
import { PlayIcon } from "lucide-react"

export function NewsSection() {
  return (
    <section className="mb-20">
      <div className="flex items-center justify-between mb-10">
        <div className="animate-fade-in">
          <h2 className="text-4xl font-bold text-gradient">Головні новини</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Останні події та оновлення</p>
        </div>
        <Button
          as={Link}
          href="/news"
          variant="bordered"
          color="primary"
          endContent={<PlayIcon size={16} />}
        >
          Всі новини
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Demo news cards */}
        <Card className="card-hover-effect">
          <CardHeader className="pb-4">
            <div className="flex justify-between items-start w-full">
              <Chip color="primary" size="sm" className="mb-3">
                Чемпіонат
              </Chip>
              <span className="text-small text-gray-500">15 грудня 2024</span>
            </div>
            <h3 className="text-xl font-bold text-left">
              Старт нового сезону чемпіонату України з 3x3
            </h3>
          </CardHeader>
          <CardBody className="pt-0">
            <p className="text-gray-600 dark:text-gray-400">
              Новий сезон чемпіонату України з 3x3 баскетболу стартує вже цього тижня. 
              Очікується участь понад 50 команд...
            </p>
          </CardBody>
        </Card>

        <Card className="card-hover-effect">
          <CardHeader className="pb-4">
            <div className="flex justify-between items-start w-full">
              <Chip color="secondary" size="sm" className="mb-3">
                Збірна
              </Chip>
              <span className="text-small text-gray-500">12 грудня 2024</span>
            </div>
            <h3 className="text-xl font-bold text-left">
              Збірна України готується до відбіркових ігор
            </h3>
          </CardHeader>
          <CardBody className="pt-0">
            <p className="text-gray-600 dark:text-gray-400">
              Національна збірна України розпочала підготовку до відбіркових ігор 
              чемпіонату світу FIBA 3x3...
            </p>
          </CardBody>
        </Card>

        <Card className="card-hover-effect">
          <CardHeader className="pb-4">
            <div className="flex justify-between items-start w-full">
              <Chip color="success" size="sm" className="mb-3">
                Молодь
              </Chip>
              <span className="text-small text-gray-500">10 грудня 2024</span>
            </div>
            <h3 className="text-xl font-bold text-left">
              Юнацька ліга: підсумки першого туру
            </h3>
          </CardHeader>
          <CardBody className="pt-0">
            <p className="text-gray-600 dark:text-gray-400">
              Завершився перший тур юнацької ліги з 3x3 баскетболу. 
              Лідирують команди зі Львова та Києва...
            </p>
          </CardBody>
        </Card>
      </div>
    </section>
  )
}
